import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const executablePath = fs.existsSync(EDGE_PATH)
  ? EDGE_PATH
  : fs.existsSync(CHROME_PATH)
    ? CHROME_PATH
    : null;

if (!executablePath) {
  console.error('Neither Edge nor Chrome executable found for puppeteer-core.');
  process.exit(1);
}

const WORKSPACE_SCREENSHOTS_DIR = path.resolve(process.cwd(), 'screenshots');
const ARTIFACT_SCREENSHOTS_DIR = process.env.ARTIFACT_SCREENSHOTS_DIR
  ? path.resolve(process.env.ARTIFACT_SCREENSHOTS_DIR)
  : null;

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function ensureCleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  fs.mkdirSync(dir, { recursive: true });
}

async function startServer() {
  console.log('Starting vite preview on port 4173...');
  const server = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
    shell: true,
    stdio: 'pipe'
  });

  const maxWaitMs = 20000;
  const startedAt = Date.now();
  while (Date.now() - startedAt < maxWaitMs) {
    try {
      const res = await fetch('http://localhost:4173/');
      if (res.ok) return server;
    } catch {
      // keep waiting until server binds port
    }
    await wait(250);
  }
  stopServer(server);
  throw new Error('Timed out waiting for vite preview server on port 4173');
}

function stopServer(server) {
  if (!server) return;
  if (process.platform === 'win32' && server.pid) {
    spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    server.kill();
  }
}

async function capture(page, folder, filename) {
  const wsFolder = path.join(WORKSPACE_SCREENSHOTS_DIR, folder);
  fs.mkdirSync(wsFolder, { recursive: true });

  const wsFile = path.join(wsFolder, filename);
  await page.screenshot({ path: wsFile, fullPage: false });

  if (ARTIFACT_SCREENSHOTS_DIR) {
    const artFolder = path.join(ARTIFACT_SCREENSHOTS_DIR, folder);
    fs.mkdirSync(artFolder, { recursive: true });
    fs.copyFileSync(wsFile, path.join(artFolder, filename));
  }
}

async function clickButton(page, matcherText, { exact = false, scopeSelector = 'body' } = {}) {
  const clicked = await page.evaluate(
    ({ target, exactMatch, scope }) => {
      const root = document.querySelector(scope) || document.body;
      const els = Array.from(root.querySelectorAll('button, a, [role="button"]'));
      const visible = els.filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });
      const el = visible.find((item) => {
        const txt = (item.textContent || '').replace(/\s+/g, ' ').trim();
        return exactMatch ? txt === target : txt.includes(target);
      });
      if (!el) return false;
      el.scrollIntoView({ block: 'center', inline: 'nearest' });
      el.click();
      if (typeof el.blur === 'function') el.blur();
      return true;
    },
    { target: matcherText, exactMatch: exact, scope: scopeSelector }
  );
  await wait(350);
  await page
    .waitForFunction(() => !(document.body.innerText || '').includes('Loading workspace...'), {
      timeout: 3000
    })
    .catch(() => {});
  return clicked;
}

async function clickByTitle(page, titleSubstr) {
  const clicked = await page.evaluate((substr) => {
    const els = Array.from(document.querySelectorAll('[title]')).filter((el) => {
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    });
    const el = els.find((item) => (item.getAttribute('title') || '').includes(substr));
    if (!el) return false;
    el.scrollIntoView({ block: 'center' });
    el.click();
    return true;
  }, titleSubstr);
  await wait(350);
  await page
    .waitForFunction(() => !(document.body.innerText || '').includes('Loading workspace...'), {
      timeout: 3000
    })
    .catch(() => {});
  return clicked;
}

async function setReactInput(page, selector, value) {
  const ok = await page.evaluate(
    ({ sel, val }) => {
      const el = document.querySelector(sel);
      if (!el) return false;
      const proto =
        el.tagName === 'TEXTAREA'
          ? window.HTMLTextAreaElement.prototype
          : window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
      if (descriptor && descriptor.set) {
        descriptor.set.call(el, val);
      } else {
        el.value = val;
      }
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
      return true;
    },
    { sel: selector, val: value }
  );
  await wait(200);
  return ok;
}

async function checkLayoutHealth(page, label) {
  return page.evaluate((lbl) => {
    const scrollW = document.documentElement.scrollWidth;
    const innerW = window.innerWidth;
    const rootText = (document.getElementById('root')?.innerText || '').trim();
    const brokenImgs = Array.from(document.images).filter(
      (img) => img.complete && img.naturalWidth === 0
    ).length;

    // Also inspect top header bar right-edge clipping AND left-vs-right group overlap
    const headerTopRow = document.querySelector('header > div > div:first-child');
    let headerClippedControls = 0;
    let headerGroupOverlap = 0;
    if (headerTopRow) {
      const controls = Array.from(headerTopRow.querySelectorAll('button, label, select'));
      controls.forEach((ctrl) => {
        const rect = ctrl.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && rect.right > innerW + 1) {
          headerClippedControls += 1;
        }
      });
      const leftGroup = headerTopRow.children[0];
      const rightGroup = headerTopRow.children[1];
      if (leftGroup && rightGroup) {
        const leftRect = leftGroup.getBoundingClientRect();
        const rightRect = rightGroup.getBoundingClientRect();
        if (leftRect.right > rightRect.left + 1) {
          headerGroupOverlap = Math.round(leftRect.right - rightRect.left);
        }
        const leftControls = Array.from(leftGroup.querySelectorAll('button, select, input'));
        leftControls.forEach((ctrl) => {
          const r = ctrl.getBoundingClientRect();
          if (r.width > 0 && r.height > 0 && r.right > rightRect.left + 1) {
            headerGroupOverlap = Math.max(headerGroupOverlap, Math.round(r.right - rightRect.left));
          }
        });
      }
    }

    // Check desktop primary tabs remain completely visible inside header bar without scrolling off-screen
    let desktopClippedTabs = 0;
    if (innerW >= 1280) {
      const tabBtns = Array.from(
        document.querySelectorAll('header > div > div:nth-child(2) button')
      );
      tabBtns.forEach((btn) => {
        const rect = btn.getBoundingClientRect();
        if (rect.right > innerW + 1) {
          desktopClippedTabs += 1;
        }
      });
    }

    return {
      label: lbl,
      scrollWidth: scrollW,
      innerWidth: innerW,
      horizontalOverflowPx: Math.max(0, scrollW - innerW),
      headerClippedControls,
      headerGroupOverlap,
      desktopClippedTabs,
      hasContent: rootText.length > 50,
      brokenImgs
    };
  }, label);
}

async function seedRichState(page) {
  await page.evaluate(async () => {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const existing = JSON.parse(localStorage.getItem('CATPREP_USER_DATA_V1') || '{}');

    existing.dailyTarget = { questions: 25, minutes: 120 };
    existing.dailyLogs = {
      ...(existing.dailyLogs || {}),
      [today]: { questionsSolved: 4, correctCount: 2, incorrectCount: 2, minutesSpent: 45 }
    };
    existing.questionAttempts = {
      'cat-2023-qa-s1-q1': {
        isCorrect: true,
        userAnswer: 1,
        timestamp: new Date().toISOString(),
        timeSpentSec: 68
      },
      'cat-2023-qa-s2-q2': {
        isCorrect: false,
        userAnswer: 0,
        timestamp: new Date().toISOString(),
        timeSpentSec: 162
      },
      'cat-2022-dilr-s1-q1': {
        isCorrect: true,
        userAnswer: 3,
        timestamp: new Date().toISOString(),
        timeSpentSec: 84
      },
      'cat-2023-varc-s2-q2': {
        isCorrect: false,
        userAnswer: 2,
        timestamp: new Date().toISOString(),
        timeSpentSec: 118
      }
    };
    existing.bookmarkedQuestions = {
      'cat-2023-qa-s2-q2': {
        date: yesterday,
        reason: 'Formula Forgotten',
        notes: 'Verify log base change properties.'
      },
      'cat-2023-varc-s2-q2': {
        date: yesterday,
        reason: 'Misread Question Statement',
        notes: 'Avoid extreme-word distractors.'
      }
    };
    existing.retestAttempts = {
      'cat-2023-qa-s2-q2': {
        stage: 0,
        nextReviewDate: today,
        lastAttemptDate: yesterday,
        isCorrect: false,
        count: 1
      },
      'cat-2023-varc-s2-q2': {
        stage: 1,
        nextReviewDate: today,
        lastAttemptDate: yesterday,
        isCorrect: true,
        count: 1
      }
    };
    existing.mockReports = [
      {
        id: 'mock-seed-1',
        examId: 'cat',
        name: 'SimCAT 1',
        platform: 'IMS SimCAT',
        date: '2026-10-15',
        scoringType: 'raw',
        maxScore: 198,
        sections: {
          varc: {
            total: 24,
            attempted: 18,
            correct: 11,
            incorrectMcq: 6,
            incorrectTita: 1,
            score: 27
          },
          dilr: {
            total: 20,
            attempted: 11,
            correct: 7,
            incorrectMcq: 4,
            incorrectTita: 0,
            score: 17
          },
          qa: { total: 22, attempted: 13, correct: 9, incorrectMcq: 3, incorrectTita: 1, score: 24 }
        },
        totalScore: 68,
        totalCapability: 102,
        panicDelta: 34,
        accuracy: 64,
        percentileEstimate: '95.0 %ile (New IIMs)'
      },
      {
        id: 'mock-seed-2',
        examId: 'cat',
        name: 'SimCAT 2',
        platform: 'IMS SimCAT',
        date: '2026-11-05',
        scoringType: 'raw',
        maxScore: 198,
        sections: {
          varc: {
            total: 24,
            attempted: 19,
            correct: 13,
            incorrectMcq: 5,
            incorrectTita: 1,
            score: 34
          },
          dilr: {
            total: 20,
            attempted: 12,
            correct: 9,
            incorrectMcq: 3,
            incorrectTita: 0,
            score: 24
          },
          qa: {
            total: 22,
            attempted: 15,
            correct: 11,
            incorrectMcq: 3,
            incorrectTita: 1,
            score: 30
          }
        },
        totalScore: 88,
        totalCapability: 110,
        panicDelta: 22,
        accuracy: 72,
        percentileEstimate: '99.0 %ile (Top IIMs tier)'
      }
    ];
    localStorage.removeItem('CATPREP_MIGRATED_IDB_V1');
    localStorage.setItem('CATPREP_USER_DATA_V1', JSON.stringify(existing));

    if (window.indexedDB) {
      await new Promise((resolve) => {
        const req = window.indexedDB.deleteDatabase('CatPrepDB');
        req.onsuccess = resolve;
        req.onerror = resolve;
        req.onblocked = resolve;
      });
    }
  });
}

async function run() {
  ensureCleanDir(WORKSPACE_SCREENSHOTS_DIR);
  if (ARTIFACT_SCREENSHOTS_DIR) {
    ensureCleanDir(ARTIFACT_SCREENSHOTS_DIR);
  }

  const server = await startServer();
  const url = 'http://localhost:4173';

  const assertions = [];
  const layoutChecks = [];
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const dialogsSeen = [];

  const assert = (id, screen, check, condition, detail = '') => {
    const status = condition ? 'PASS' : 'FAIL';
    assertions.push({ id, screen, check, status, detail });
    const mark = condition ? '✓' : '✗';
    console.log(`  ${mark} [${screen}] ${check}${detail ? ` (${detail})` : ''}`);
  };

  console.log(`Connecting to browser at ${executablePath}...`);
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  try {
    // =========================================================================
    // PASS A: DESKTOP E2E FUNCTIONAL VALIDATION (1440x900)
    // =========================================================================
    const page = await browser.newPage();
    let ignoreNetworkErrors = false;

    page.on('console', (msg) => {
      if (msg.type() === 'error' && !ignoreNetworkErrors) {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message || String(err));
    });
    page.on('requestfailed', (req) => {
      if (!ignoreNetworkErrors && req.url().startsWith(url)) {
        failedRequests.push(`${req.url()} (${req.failure()?.errorText || 'failed'})`);
      }
    });
    page.on('dialog', async (dialog) => {
      dialogsSeen.push({ type: dialog.type(), message: dialog.message() });
      await dialog.accept();
    });

    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    await page.setViewport({ width: 1440, height: 900 });

    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => {
      localStorage.clear();
      if (window.indexedDB) {
        await new Promise((resolve) => {
          const req = window.indexedDB.deleteDatabase('CatPrepDB');
          req.onsuccess = resolve;
          req.onerror = resolve;
          req.onblocked = resolve;
        });
      }
    });
    await page.reload({ waitUntil: 'networkidle0' });
    await wait(600);

    // 01. DASHBOARD (Empty -> Interactions -> XAT -> Populated -> Dark)
    console.log('\n--- Desktop 01. Dashboard Screen ---');
    const dashEmptyText = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-01',
      '01_dashboard',
      'Fresh guest install renders CAT Dashboard, zero metrics & pacing telemetry',
      dashEmptyText.includes('Preparation Dashboard') &&
        dashEmptyText.includes('0/25 Qs Today') &&
        dashEmptyText.includes('Section Pacing & ABC Triage Telemetry')
    );
    await capture(page, '01_dashboard', '01_empty_fresh_install_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '01_dashboard_empty_desktop'));

    // Empty Mistake Notebook check while clean
    await clickButton(page, 'Mistake Notebook');
    await wait(300);
    const emptyNotebookText = await page.evaluate(() => document.body.innerText);
    assert(
      'NB-01',
      '07_mistake_notebook',
      'Empty Mistake Notebook displays zero-error empty state & CTA',
      emptyNotebookText.includes('Zero Unresolved Errors!') &&
        emptyNotebookText.includes('Start Practicing PYQs')
    );
    await capture(page, '07_mistake_notebook', '01_empty_notebook_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '07_mistake_notebook_empty_desktop'));

    await clickButton(page, 'Start Practicing PYQs');
    const pracFromEmpty = await page.evaluate(() =>
      document.body.innerText.includes('Practice & Solutions')
    );
    assert(
      'NB-02',
      '07_mistake_notebook',
      'Empty Notebook CTA navigates cleanly to Practice',
      pracFromEmpty
    );

    await clickButton(page, 'Daily Tracker');
    await clickButton(page, '+30m');
    const after30m = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-02',
      '01_dashboard',
      'Quick-add +30m logs 30 mins today',
      after30m.includes('30') && after30m.includes('0h 30m')
    );

    await clickButton(page, 'Adjust Target');
    await setReactInput(page, 'input[min="5"][max="150"]', '30');
    await clickButton(page, 'Save New Targets');
    const afterTargetSave = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-03',
      '01_dashboard',
      'Daily Target Editor saves and updates header target pill to 0/30',
      afterTargetSave.includes('0/30 Qs Today')
    );

    await clickByTitle(page, 'Customize exam target date');
    await setReactInput(page, 'input[type="date"]', '2027-11-28');
    await capture(page, '01_dashboard', '03_edit_targets_and_date_desktop.png');
    await clickByTitle(page, 'Customize exam target date');

    await page.reload({ waitUntil: 'networkidle0' });
    await wait(500);
    const afterReloadDash = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-04',
      '01_dashboard',
      'Dashboard target (30 Qs) & logged time (30 mins) persist across reload',
      afterReloadDash.includes('0/30 Qs Today') && afterReloadDash.includes('0h 30m')
    );

    await page.select('header select', 'xat');
    await wait(350);
    const xatDashText = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-05',
      '01_dashboard',
      'ExamSelector switches dashboard dynamically to XAT (VAL / DM / QADI)',
      xatDashText.includes('XAT (Xavier Aptitude Test) Preparation Dashboard') &&
        xatDashText.includes('210 mins') &&
        xatDashText.includes('DM') &&
        xatDashText.includes('QADI')
    );
    await capture(page, '01_dashboard', '04_xat_exam_switched_desktop.png');

    await clickButton(page, 'Mock Scorecards');
    await wait(300);
    const xatEmptyMock = await page.evaluate(() => document.body.innerText);
    assert(
      'MOCK-01',
      '08_mock_scorecards',
      'Empty XAT Mock Scorecard displays empty state & Log First XAT Mock CTA',
      xatEmptyMock.includes('No XAT Mock Tests Logged Yet') &&
        xatEmptyMock.includes('Log First XAT Mock')
    );
    await capture(page, '08_mock_scorecards', '01_empty_mocks_desktop.png');

    await page.select('header select', 'cat');
    await clickButton(page, 'Daily Tracker');
    await seedRichState(page);
    await page.reload({ waitUntil: 'networkidle0' });
    await wait(700);

    const populatedDashText = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-06',
      '01_dashboard',
      'Populated Dashboard renders SRS Due Blind Re-Test alert & Section Pacing Telemetry',
      populatedDashText.includes('Mistakes Due for Blind Re-Test') &&
        populatedDashText.includes('Section Pacing & ABC Triage Telemetry') &&
        populatedDashText.includes('01:08')
    );
    await capture(page, '01_dashboard', '02_populated_with_srs_alert_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '01_dashboard_populated_desktop'));

    const heatmapVisible = await page.evaluate(() => {
      const heading = Array.from(document.querySelectorAll('h2, h3')).find((el) =>
        (el.textContent || '').includes('Study Consistency Heatmap')
      );
      if (!heading) return false;
      heading.scrollIntoView({ block: 'center' });
      return true;
    });
    await wait(250);
    assert(
      'DASH-08',
      '01_dashboard',
      'ActivityHeatmapCard renders trailing 16-week study consistency heatmap',
      heatmapVisible
    );
    await capture(page, '01_dashboard', '07_activity_heatmap_desktop.png');
    await page.evaluate(() => window.scrollTo({ top: 0 }));

    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await wait(300);
    const darkBg = await page.evaluate(() => {
      const rootDiv = document.querySelector('#root > div');
      return rootDiv ? getComputedStyle(rootDiv).backgroundColor : '';
    });
    assert(
      'DASH-07',
      '01_dashboard',
      'Dark mode applies dark slate surface background cleanly',
      darkBg !== '' && darkBg !== 'rgb(248, 250, 252)',
      `computed bg=${darkBg}`
    );
    await capture(page, '01_dashboard', '06_dashboard_dark_mode_desktop.png');
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    await wait(250);

    await clickButton(page, 'Review Due Mistakes');
    const jumpedDueText = await page.evaluate(() => document.body.innerText);
    assert(
      'DASH-08',
      '01_dashboard',
      'Review Due Mistakes banner deep-links directly to Mistake Notebook',
      jumpedDueText.includes('Mistake & Revision Notebook')
    );

    // 02. STUDY PLANNER
    console.log('\n--- Desktop 02. Study Planner Screen ---');
    await clickButton(page, 'Study Planner');
    const planner3mText = await page.evaluate(() => document.body.innerText);
    assert(
      'PLAN-01',
      '02_study_planner',
      'Multi-Track Study Planner loads 3-Month track & phases',
      planner3mText.includes('Study Planner & Strategy Engine') &&
        planner3mText.includes('Multi-Track Horizons')
    );
    await capture(page, '02_study_planner', '01_multitrack_3month_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '02_study_planner_3m_desktop'));

    await clickButton(page, '1-Month Lockdown');
    const planner1mText = await page.evaluate(() => document.body.innerText);
    assert(
      'PLAN-02',
      '02_study_planner',
      'Switching to 1-Month track updates phase roadmap',
      planner1mText.includes('1-Month') || planner1mText.includes('Lockdown')
    );
    await capture(page, '02_study_planner', '02_multitrack_1month_desktop.png');

    await clickButton(page, 'R-E-S-T Weekly');
    const restText = await page.evaluate(() => document.body.innerText);
    assert(
      'PLAN-03',
      '02_study_planner',
      'R-E-S-T Weekly mode renders weekly banner & 7-day schedule',
      restText.includes('Weekly Study Planner (R-E-S-T Framework)') &&
        restText.includes('Add Custom Task')
    );
    await capture(page, '02_study_planner', '03_rest_weekly_planner_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '02_study_planner_rest_desktop'));

    await clickButton(page, 'Add Custom Task');
    await capture(page, '02_study_planner', '04_rest_add_task_modal_desktop.png');
    await setReactInput(
      page,
      'input[placeholder*="Solve 10 Time Speed Distance"]',
      'Solve 15 Permutation PYQs'
    );
    await clickButton(page, 'Add Task');
    const afterAddTask = await page.evaluate(() => document.body.innerText);
    assert(
      'PLAN-04',
      '02_study_planner',
      'AddTaskModal creates custom task inside Monday schedule',
      afterAddTask.includes('Solve 15 Permutation PYQs')
    );

    await clickButton(page, 'AI Adaptive Plan');
    await wait(350);
    const adaptiveText = await page.evaluate(() => document.body.innerText);
    const hasExportIcs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('main button')).some((b) =>
        (b.textContent || '').includes('Export .ics')
      )
    );
    assert(
      'PLAN-05',
      '02_study_planner',
      'AI Adaptive Plan generates telemetry coach suggestions & Export .ics control',
      adaptiveText.includes('Adaptive Weekly Schedule Coach') && hasExportIcs
    );
    await capture(page, '02_study_planner', '06_adaptive_ai_schedule_desktop.png');

    // 03. SPRINT PLANS
    console.log('\n--- Desktop 03. Sprint Plans Screen ---');
    await clickButton(page, 'Sprint Plans');
    const sprint3mText = await page.evaluate(() => document.body.innerText);
    assert(
      'SPRINT-01',
      '03_sprint_plans',
      'Sprint Plans renders 3-Month countdown blueprint',
      sprint3mText.includes('CAT Sprint Roadmaps & Countdown Plans') &&
        sprint3mText.includes('Milestone Completion')
    );

    const toggledSprint = await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll('main button'));
      const checkBtn = btns.find(
        (b) =>
          b.closest('[class*="border"]') &&
          b.textContent &&
          b.textContent.trim().length > 15 &&
          !b.textContent.includes('Sprint') &&
          !b.textContent.includes('Lockdown') &&
          !b.textContent.includes('Countdown') &&
          !b.textContent.includes('Resources') &&
          !b.textContent.includes('Done') &&
          !b.textContent.includes('Reset')
      );
      if (checkBtn) {
        checkBtn.click();
        return true;
      }
      return false;
    });
    await wait(250);
    assert(
      'SPRINT-02',
      '03_sprint_plans',
      'Sprint milestone interaction toggles cleanly',
      toggledSprint
    );
    await capture(page, '03_sprint_plans', '01_sprint_3month_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '03_sprint_3m_desktop'));

    await clickButton(page, '1-Month Lockdown');
    await capture(page, '03_sprint_plans', '02_sprint_1month_desktop.png');

    await clickButton(page, '1-Week Countdown');
    await capture(page, '03_sprint_plans', '03_sprint_1week_desktop.png');

    await clickButton(page, 'Internet Resources');
    const sprintResText = await page.evaluate(() => document.body.innerText);
    assert(
      'SPRINT-03',
      '03_sprint_plans',
      'Internet Resources sub-tab renders curated portals & playlists',
      sprintResText.includes('2IIM') || sprintResText.includes('Rodha')
    );
    await capture(page, '03_sprint_plans', '04_sprint_resources_subtab_desktop.png');

    // 04. SYLLABUS MANAGER & FLASHCARDS
    console.log('\n--- Desktop 04. Syllabus & Flashcards Screen ---');
    await clickButton(page, 'Syllabus & Weightage');
    const sylText = await page.evaluate(() => document.body.innerText);
    assert(
      'SYL-01',
      '04_syllabus_and_flashcards',
      'Syllabus Manager renders section tabs & topic rows',
      sylText.includes('Syllabus & Topic Planner') && sylText.includes('5-Min Flashcards')
    );
    await capture(page, '04_syllabus_and_flashcards', '01_syllabus_qa_overview_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '04_syllabus_desktop'));

    await setReactInput(page, 'input[placeholder*="Search topics"]', 'Percentage');
    await wait(200);
    const filteredSyl = await page.evaluate(() => document.body.innerText);
    assert(
      'SYL-02',
      '04_syllabus_and_flashcards',
      'Search input filters syllabus topics accurately',
      filteredSyl.includes('Percentage')
    );
    await setReactInput(page, 'input[placeholder*="Search topics"]', '');
    await wait(200);

    const expandedTopic = await page.evaluate(() => {
      const topicToggle = document.querySelector('main button[data-topic-toggle="true"]');
      if (!topicToggle) return false;
      topicToggle.click();
      return true;
    });
    await wait(300);
    assert(
      'SYL-03',
      '04_syllabus_and_flashcards',
      'Topic row expands TopicDetailsDrawer cleanly',
      expandedTopic
    );
    await capture(page, '04_syllabus_and_flashcards', '02_topic_details_drawer_open_desktop.png');

    const matrixVisible = await page.evaluate(() => {
      const el = Array.from(document.querySelectorAll('h2, h3')).find((h) =>
        (h.textContent || '').includes('Topic Accuracy & Pacing Matrix')
      );
      if (!el) return false;
      el.scrollIntoView({ block: 'center' });
      return true;
    });
    await wait(250);
    assert(
      'SYL-06',
      '04_syllabus_and_flashcards',
      'TopicAccuracyCard displays practiced topic accuracy & avg solve-time telemetry',
      matrixVisible
    );
    await capture(page, '04_syllabus_and_flashcards', '06_topic_accuracy_matrix_desktop.png');
    await page.evaluate(() => window.scrollTo({ top: 0 }));

    await clickButton(page, '5-Min Flashcards');
    const fcFront = await page.evaluate(() => document.body.innerText);
    assert(
      'SYL-04',
      '04_syllabus_and_flashcards',
      '5-Min Flashcards modal opens active-recall deck',
      fcFront.includes('5-Min Formula & Cheatsheet Flashcards')
    );
    await capture(page, '04_syllabus_and_flashcards', '03_flashcards_front_desktop.png');

    await clickButton(page, 'Tap to reveal formula', { scopeSelector: '.fixed.inset-0' });
    await wait(250);
    const fcFlipped = await page.evaluate(() =>
      /Formula & Shortcut Cheatsheet/i.test(document.body.innerText)
    );
    assert(
      'SYL-05',
      '04_syllabus_and_flashcards',
      'Flashcard button flips cleanly to formula cheatsheet',
      fcFlipped
    );
    await capture(page, '04_syllabus_and_flashcards', '04_flashcards_flipped_desktop.png');

    await clickButton(page, 'Add Card', { scopeSelector: '.fixed.inset-0' });
    await setReactInput(page, 'input[placeholder*="Euler Totient"]', 'Modular Euler Totient Check');
    await setReactInput(
      page,
      'textarea[placeholder*="Formula, shortcut"]',
      'If gcd(a, n) = 1 then a^phi(n) ≡ 1 (mod n).'
    );
    await clickButton(page, 'Save Flashcard', { scopeSelector: '.fixed.inset-0' });
    await wait(250);
    await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0');
      if (!modal) return;
      const customLbl = Array.from(modal.querySelectorAll('label')).find((l) =>
        (l.textContent || '').includes('Custom Only')
      );
      const cb = customLbl?.querySelector('input[type="checkbox"]');
      if (cb && !cb.checked) cb.click();
    });
    await wait(200);
    const customCardCreated = await page.evaluate(() =>
      document.body.innerText.includes('Modular Euler Totient Check')
    );
    assert(
      'SYL-07',
      '04_syllabus_and_flashcards',
      'Custom flashcard creation form persists & displays new formula card',
      customCardCreated
    );
    await capture(page, '04_syllabus_and_flashcards', '07_custom_flashcard_desktop.png');
    await page.keyboard.press('Escape');
    await wait(300);

    // 05. QUESTION PRACTICE ARENA
    console.log('\n--- Desktop 05. Practice Arena Screen ---');
    await clickButton(page, 'PYQs & Solutions');
    const pracText = await page.evaluate(() => document.body.innerText);
    assert(
      'PRAC-01',
      '05_practice_arena',
      'Practice Arena displays filtered CAT PYQs & split-pane items',
      pracText.includes('Practice & Solutions') && pracText.includes('Showing 52 Questions')
    );
    await capture(page, '05_practice_arena', '01_practice_list_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '05_practice_desktop'));

    await page.select('main select', 'dilr');
    await wait(400);
    const dilrText = await page.evaluate(() => document.body.innerText);
    assert(
      'PRAC-02',
      '05_practice_arena',
      'DILR filter activates Split-Pane Set view with passage/table left & stepper right',
      /DILR Set/i.test(dilrText) && dilrText.includes('Set Questions:') && dilrText.includes('4 Qs')
    );

    // Sequential real mouse taps on CatCalculatorModal + verify keyboard '9' blocked
    await clickButton(page, 'Calculator');
    for (const label of ['7', '+', '5', '=']) {
      await clickButton(page, label, {
        exact: true,
        scopeSelector: '[aria-label="CAT On-Screen Calculator"]'
      });
    }
    await page.keyboard.press('9');
    await wait(150);
    const calcDisplayVal = await page.evaluate(() => {
      const disp = document.querySelector('[data-testid="cat-calc-display"]');
      return disp ? disp.textContent.trim() : '';
    });
    assert(
      'PRAC-03',
      '05_practice_arena',
      'Mouse-only CAT Calculator computes 7 + 5 = 12 & ignores keyboard digit 9',
      calcDisplayVal === '12',
      `display=${calcDisplayVal}`
    );
    await capture(page, '05_practice_arena', '02_split_pane_dilr_and_calculator_desktop.png');
    await clickButton(page, 'Calculator');

    // Declarative SVG Diagram + Pre-submission Socratic Hint (1/3)
    const svgCardReady = await page.evaluate(() => {
      const card = document.getElementById('question-card-cat-2023-dilr-s2-q2');
      if (!card) return false;
      card.scrollIntoView({ block: 'center' });
      return Boolean(card.querySelector('svg'));
    });
    await wait(250);
    if (svgCardReady) {
      await clickButton(page, 'Socratic Hint (1/3)', {
        scopeSelector: '#question-card-cat-2023-dilr-s2-q2'
      });
      await wait(300);
      await page.evaluate(() => {
        const fig = document.querySelector('#question-card-cat-2023-dilr-s2-q2 figure');
        if (fig) {
          const top = fig.getBoundingClientRect().top + window.scrollY - 125;
          window.scrollTo({ top: Math.max(0, top) });
        }
      });
      await wait(200);
    }
    const hintText = await page.evaluate(() => {
      const card = document.getElementById('question-card-cat-2023-dilr-s2-q2');
      return card ? card.textContent || '' : '';
    });
    assert(
      'PRAC-09',
      '05_practice_arena',
      'Built-in SVG QuestionDiagram renders cleanly & Socratic Hint (1/3) coaches without spoiling answer',
      svgCardReady &&
        hintText.includes('Socratic Coaching Hints (1/3)') &&
        /3-Set Survey Overlap/i.test(hintText)
    );
    await capture(page, '05_practice_arena', '08_svg_diagram_and_socratic_hint_desktop.png');
    await page.evaluate(() => window.scrollTo({ top: 0 }));

    // Interactive answer selection + evaluation + 4-tier solution drawer (keep Status='all' so submitted card stays visible!)
    await clickButton(page, 'Reset');
    await wait(250);
    await page.select('main select', 'qa');
    await wait(300);

    const firstCardOptionClicked = await page.evaluate(() => {
      const cards = Array.from(document.querySelectorAll('[id^="question-card-"]'));
      const card = cards.find((c) => c.innerText.includes('Submit & Evaluate'));
      if (!card) return false;
      card.click();
      // QuestionOptions has buttons containing <span ...>A</span><div>...</div> -> textContent starts with A..E
      const optBtn = Array.from(card.querySelectorAll('button')).find((b) => {
        const firstChild = b.firstElementChild;
        return firstChild && /^[A-E]$/.test((firstChild.textContent || '').trim());
      });
      if (optBtn) {
        optBtn.click();
        return card.id;
      }
      const input = card.querySelector('input[type="text"], input[type="number"]');
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        ).set;
        setter.call(input, '12');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        return card.id;
      }
      return false;
    });
    await wait(200);
    if (firstCardOptionClicked) {
      await clickButton(page, 'Submit & Evaluate', { scopeSelector: `#${firstCardOptionClicked}` });
      await page.evaluate((cardId) => {
        const el = document.getElementById(cardId);
        if (el) el.scrollIntoView({ block: 'center' });
      }, firstCardOptionClicked);
    }
    await wait(400);
    const afterSubmitText = await page.evaluate((cardId) => {
      const el = cardId ? document.getElementById(cardId) : document.body;
      return el ? el.innerText : '';
    }, firstCardOptionClicked);
    assert(
      'PRAC-04',
      '05_practice_arena',
      'Submitting MCQ/TITA answer evaluates result & opens 4-tier solution drawer',
      Boolean(firstCardOptionClicked) &&
        (afterSubmitText.includes('Correct (+3 Marks)') ||
          afterSubmitText.includes('Incorrect (-1 Mark Penalty)') ||
          afterSubmitText.includes('Incorrect (0 Penalty')) &&
        (afterSubmitText.includes('Core Concept') || afterSubmitText.includes('Step-by-Step'))
    );
    await capture(page, '05_practice_arena', '03_submitted_solution_4tier_desktop.png');

    // Empty filter state
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('main select'));
      if (selects[0] && selects[2] && selects[3]) {
        selects[0].value = 'dilr';
        selects[0].dispatchEvent(new Event('change', { bubbles: true }));
        selects[2].value = 'bookmarked';
        selects[2].dispatchEvent(new Event('change', { bubbles: true }));
        selects[3].value = '2020';
        selects[3].dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await wait(300);
    const emptyPrac = await page.evaluate(() =>
      document.body.innerText.includes('No Questions Match Your Filter')
    );
    assert(
      'PRAC-05',
      '05_practice_arena',
      'Empty filter combination shows EmptyState & Reset CTA',
      emptyPrac
    );
    await capture(page, '05_practice_arena', '05_empty_filter_state_desktop.png');
    await clickButton(page, 'Reset Filters');
    await wait(300);

    // Add Custom Question Modal
    await clickButton(page, 'Add Custom / Screenshot');
    await setReactInput(page, 'input[placeholder*="Time Speed Distance"]', 'Custom Algebra E2E');
    await setReactInput(
      page,
      'textarea[placeholder*="Type question statement"]',
      'If $x + 3 = 10$, what is $x^2$?'
    );
    await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0');
      if (!modal) return;
      const optInputs = Array.from(modal.querySelectorAll('input[placeholder^="Option "]'));
      const vals = ['49', '36', '25', '64'];
      optInputs.slice(0, 4).forEach((inp, idx) => {
        const setter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        ).set;
        setter.call(inp, vals[idx] || '0');
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
    await wait(200);
    await capture(page, '05_practice_arena', '04_add_custom_question_modal_desktop.png');
    await clickButton(page, 'Save to Question Bank');
    await wait(400);
    const afterCustomQ = await page.evaluate(() =>
      document.body.innerText.includes('Custom Algebra E2E')
    );
    assert(
      'PRAC-06',
      '05_practice_arena',
      'AddQuestionModal saves custom question cleanly',
      afterCustomQ
    );

    // 06. TIMED MINI-MOCK SIMULATOR (runs immediately on same desktop tab!)
    console.log('\n--- Desktop 06. Timed Mini-Mock Simulator ---');
    await clickButton(page, 'Timed Mini-Mock');
    const simSetupText = await page.evaluate(() => document.body.innerText);
    assert(
      'SIM-01',
      '06_timed_mini_mock',
      'Timed Mini-Mock Simulator opens preset configurator',
      simSetupText.includes('Configure Timed Drill') && simSetupText.includes('Start Simulation')
    );
    const simHasFullAndShuffle = await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0');
      if (!modal) return false;
      const text = modal.innerText || '';
      const hasFullMock = text.includes('Full CAT Mock (120 mins');
      const hasShuffle = text.includes('Shuffled (Sets Kept Intact)');
      const select = modal.querySelector('select');
      if (select) {
        select.value = 'shuffled';
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return hasFullMock && hasShuffle;
    });
    await wait(200);
    assert(
      'SIM-04',
      '06_timed_mini_mock',
      'Simulator supports Full CAT 120m Locked Sections preset & Shuffled set-intact pool builder',
      simHasFullAndShuffle
    );
    await capture(page, '06_timed_mini_mock', '01_preset_selector_desktop.png');

    await clickButton(page, 'Start Simulation');
    await wait(1200);
    const simActiveText = await page.evaluate(() => document.body.innerText);
    assert(
      'SIM-02',
      '06_timed_mini_mock',
      'Active Simulator starts countdown & displays TCS iON Question Palette',
      simActiveText.includes('Question 1 of') &&
        simActiveText.includes('Submit Drill') &&
        !simActiveText.includes('20:00')
    );

    await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0');
      if (!modal) return;
      const optBtn = Array.from(modal.querySelectorAll('button')).find((b) => {
        const firstChild = b.firstElementChild;
        return firstChild && /^[A-E]$/.test((firstChild.textContent || '').trim());
      });
      if (optBtn) optBtn.click();
    });
    await wait(200);
    await clickButton(page, 'Save & Next');
    await wait(300);
    await capture(page, '06_timed_mini_mock', '02_active_simulator_palette_desktop.png');

    await clickButton(page, 'Submit Drill');
    await wait(400);
    const simSummaryText = await page.evaluate(() => document.body.innerText);
    assert(
      'SIM-03',
      '06_timed_mini_mock',
      'Submitting Drill displays post-drill scorecard summary',
      simSummaryText.includes('Net Score') || simSummaryText.includes('Accuracy')
    );
    await capture(page, '06_timed_mini_mock', '03_post_drill_summary_desktop.png');
    await clickByTitle(page, 'Exit Simulator');
    await wait(300);

    // 07. MISTAKE NOTEBOOK (Populated)
    console.log('\n--- Desktop 07. Mistake Notebook Screen ---');
    await clickButton(page, 'Mistake Notebook');
    await wait(350);
    const nbPopText = await page.evaluate(() => document.body.innerText);
    assert(
      'NB-03',
      '07_mistake_notebook',
      'Populated Notebook renders Root-Cause chart, Due Today pill & SRS badges',
      nbPopText.includes('Mistake & Revision Notebook') &&
        nbPopText.includes('Due Today') &&
        nbPopText.includes('Formula Forgotten')
    );
    await capture(page, '07_mistake_notebook', '02_populated_with_root_cause_chart_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '07_mistake_notebook_desktop'));

    await clickButton(page, 'Edit', { scopeSelector: 'main' });
    await setReactInput(page, 'main textarea', 'Updated reflection: memorize log base swap rule.');
    await clickButton(page, 'Save Reflection');
    const afterNoteSave = await page.evaluate(() =>
      document.body.innerText.includes('Updated reflection: memorize log base swap rule.')
    );
    assert(
      'NB-04',
      '07_mistake_notebook',
      'Inline mistake reflection note saves cleanly',
      afterNoteSave
    );

    await clickButton(page, 'Re-test', { exact: true, scopeSelector: 'main' });
    await wait(300);
    const retestActiveText = await page.evaluate(() => document.body.innerText);
    assert(
      'NB-05',
      '07_mistake_notebook',
      'Inline Blind Re-Test mode hides solution & presents options',
      /Active Re-Test Mode/i.test(retestActiveText)
    );
    await page.evaluate(() => {
      const box = Array.from(document.querySelectorAll('main div')).find((d) =>
        /Active Re-Test Mode/i.test(d.textContent || '')
      );
      if (!box) return;
      const opt = Array.from(box.querySelectorAll('button')).find((b) => {
        const firstChild = b.firstElementChild;
        return firstChild && /^[A-E]$/.test((firstChild.textContent || '').trim());
      });
      if (opt) opt.click();
    });
    await wait(200);
    await capture(page, '07_mistake_notebook', '03_inline_blind_retest_active_desktop.png');
    await clickButton(page, 'Submit Re-Test Attempt');
    await wait(350);

    await clickButton(page, 'To Flashcard', { scopeSelector: 'main' });
    await wait(250);
    const notebookBridgeState = await page.evaluate(() => {
      const txt = document.body.innerText;
      return {
        savedCard: txt.includes('Saved Card'),
        hasExportSrs: txt.includes('Export SRS .ics'),
        hasExamScope: txt.includes('All Exams') && txt.includes('CAT Only')
      };
    });
    assert(
      'NB-06',
      '07_mistake_notebook',
      'Mistake Notebook converts mistake To Flashcard, exposes Exam Scope & Export SRS .ics',
      notebookBridgeState.savedCard &&
        notebookBridgeState.hasExportSrs &&
        notebookBridgeState.hasExamScope
    );
    await capture(page, '07_mistake_notebook', '05_mistake_to_flashcard_and_scope_desktop.png');

    // 08. MOCK SCORECARDS (Desktop Populated, Log CAT, Log GMAT)
    console.log('\n--- Desktop 08. Mock Scorecards Screen ---');
    await clickButton(page, 'Mock Scorecards');
    await wait(350);
    const mocksPopText = await page.evaluate(() => document.body.innerText);
    assert(
      'MOCK-02',
      '08_mock_scorecards',
      'Populated Mock Scorecards renders SVG Trendline, Panic Delta & cards',
      mocksPopText.includes('SimCAT 1') &&
        mocksPopText.includes('SimCAT 2') &&
        mocksPopText.includes('Panic Delta')
    );
    await capture(page, '08_mock_scorecards', '02_populated_trend_and_cards_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '08_mock_scorecards_desktop'));

    await clickButton(page, 'Log CAT Mock');
    await setReactInput(page, 'input[placeholder*="SimCAT 4"]', 'SimCAT 3');
    await capture(page, '08_mock_scorecards', '03_log_cat_mock_modal_desktop.png');
    await clickButton(page, 'Save Scorecard');
    await wait(350);
    const hasSimcat3 = await page.evaluate(() => document.body.innerText.includes('SimCAT 3'));
    assert(
      'MOCK-03',
      '08_mock_scorecards',
      'LogMockModal saves CAT mock scorecard & persists in list',
      hasSimcat3
    );

    await clickByTitle(page, 'Edit mock & update Untimed Capability autopsy');
    await wait(250);
    const editModalText = await page.evaluate(() => document.body.innerText);
    assert(
      'MOCK-05',
      '08_mock_scorecards',
      'Mock Autopsy editor opens existing scorecard with Update Scorecard CTA',
      editModalText.includes('Update Scorecard')
    );
    await capture(page, '08_mock_scorecards', '06_edit_mock_autopsy_desktop.png');
    await clickButton(page, 'Update Scorecard');
    await wait(300);

    await page.select('header select', 'gmat');
    await wait(350);
    await clickButton(page, 'Log First GMAT Mock');
    const gmatModalText = await page.evaluate(() => document.body.innerText);
    assert(
      'MOCK-04',
      '08_mock_scorecards',
      'GMAT Focus LogMockModal adapts to 60–90 sections & 205–805 scaled composite',
      gmatModalText.includes('GMAT Focus Scaled Scoring (205–805)') &&
        gmatModalText.includes('/ 90')
    );
    await capture(page, '08_mock_scorecards', '04_log_gmat_mock_modal_desktop.png');
    await clickButton(page, 'Cancel');
    await page.select('header select', 'cat');
    await wait(250);

    // 09. RESOURCES GUIDE (Desktop)
    console.log('\n--- Desktop 09. Resources Guide Screen ---');
    await clickButton(page, 'Resources');
    await wait(300);
    const resText = await page.evaluate(() => document.body.innerText);
    assert(
      'RES-01',
      '09_resources',
      'Resources screen renders benchmark tables, PYQ repositories & video channels',
      resText.includes('Score vs Percentile') || resText.includes('Past Papers')
    );
    await capture(page, '09_resources', '01_resources_desktop.png');
    layoutChecks.push(await checkLayoutHealth(page, '09_resources_desktop'));

    await clickButton(page, 'GMAT Focus', { scopeSelector: 'main' });
    await wait(250);
    const gmatResText = await page.evaluate(() => document.body.innerText);
    assert(
      'RES-02',
      '09_resources',
      'Resources multi-exam switcher renders GMAT Focus (205–805) benchmark table & prep links',
      gmatResText.includes('205–805') && gmatResText.includes('GMAC')
    );
    await capture(page, '09_resources', '03_resources_gmat_focus_desktop.png');
    await clickButton(page, 'CAT', { exact: true, scopeSelector: 'main' });
    await wait(200);

    // 10. SETTINGS, EXPORT & OFFLINE PWA
    console.log('\n--- Desktop 10. Settings, Auth Status, Backup & Offline PWA ---');
    await clickByTitle(page, 'AI & System Settings');
    await wait(250);
    const settingsText = await page.evaluate(() => document.body.innerText);
    assert(
      'SYS-01',
      '10_settings_auth_backup_and_pwa',
      'AI Settings modal opens & renders API key form',
      settingsText.includes('AI & System Settings') &&
        settingsText.includes('Google Gemini API Key')
    );
    await setReactInput(page, 'input[placeholder*="AIzaSy"]', 'AIzaSy_E2E_DEMO_KEY');
    await clickButton(page, 'Save Settings');
    await wait(200);
    const savedKey = await page.evaluate(() => localStorage.getItem('CATPREP_GEMINI_API_KEY'));
    assert(
      'SYS-02',
      '10_settings_auth_backup_and_pwa',
      'Settings modal persists Gemini API key to localStorage',
      savedKey === 'AIzaSy_E2E_DEMO_KEY'
    );
    await capture(page, '10_settings_auth_backup_and_pwa', '01_ai_settings_modal_desktop.png');
    await page.evaluate(() => localStorage.removeItem('CATPREP_GEMINI_API_KEY'));

    // Test Settings Theme Switcher ('Dark') + Cross-Device Diagram Sync toggle + Escape dismissal
    await clickButton(page, 'Dark', { exact: true, scopeSelector: '.fixed.inset-0' });
    await wait(200);
    const cbSel = 'input[aria-label="Toggle cross-device diagram sync"]';
    const initialCbState = await page.$eval(cbSel, (el) => el.checked).catch(() => null);
    await page.click(cbSel);
    await wait(150);
    const toggledOffState = await page.$eval(cbSel, (el) => el.checked).catch(() => null);
    await page.click(cbSel);
    await wait(150);
    const toggledOnState = await page.$eval(cbSel, (el) => el.checked).catch(() => null);
    const isDarkHtml = await page.evaluate(() =>
      document.documentElement.classList.contains('dark')
    );
    await wait(200);
    await capture(
      page,
      '10_settings_auth_backup_and_pwa',
      '03_settings_dark_theme_and_sync_desktop.png'
    );
    await clickButton(page, 'System', { exact: true, scopeSelector: '.fixed.inset-0' });
    await page.keyboard.press('Escape');
    await wait(250);
    const settingsClosedOnEsc = await page.evaluate(
      () => !document.querySelector('.fixed.inset-0')
    );
    assert(
      'SYS-08',
      '10_settings_auth_backup_and_pwa',
      'Settings Theme switcher activates dark class, WebP Diagram Sync toggles, & Escape closes modal',
      isDarkHtml &&
        initialCbState === true &&
        toggledOffState === false &&
        toggledOnState === true &&
        settingsClosedOnEsc
    );

    // Check Firebase Auth sign-in button state (when Firebase is configured via .env.local vs guest setup modal)
    const signInTitle = await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll('header button')).find((b) =>
        (b.textContent || '').includes('Sign in')
      );
      return btn ? btn.getAttribute('title') || '' : '';
    });
    assert(
      'SYS-03',
      '10_settings_auth_backup_and_pwa',
      'Google Sign-In control reports configured Firebase auth readiness cleanly',
      signInTitle.includes('Sign in with your Google account') ||
        signInTitle.includes('Configure Firebase')
    );

    const exportClicked = await clickByTitle(page, 'Backup progress as JSON');
    assert(
      'SYS-04',
      '10_settings_auth_backup_and_pwa',
      'JSON backup export button executes cleanly',
      exportClicked
    );

    // Offline PWA Reload Verification
    await page.goto(url, { waitUntil: 'networkidle0' });
    const swReady = await page.evaluate(async () => {
      if (!('serviceWorker' in navigator)) return false;
      const reg = await navigator.serviceWorker.ready;
      return Boolean(reg && reg.active);
    });
    ignoreNetworkErrors = true;
    await page.setOfflineMode(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await wait(900);
    const offlineText = await page.evaluate(() => document.body.innerText || '');
    assert(
      'SYS-05',
      '10_settings_auth_backup_and_pwa',
      'Offline PWA Service Worker serves full app & hydrated state cleanly',
      swReady && offlineText.includes('Preparation Dashboard'),
      `swActive=${swReady}`
    );
    await capture(page, '10_settings_auth_backup_and_pwa', '02_offline_pwa_reload_desktop.png');
    await page.setOfflineMode(false);
    ignoreNetworkErrors = false;
    await page.close();

    // =========================================================================
    // PASS B: DEDICATED MOBILE VIEWPORT E2E SUITE (390x844)
    // Using a dedicated mobile page avoids mid-session Chromium isMobile reloads!
    // =========================================================================
    console.log('\n--- Mobile 390x844 Cross-Screen Validation & Capture ---');
    const mobilePage = await browser.newPage();
    mobilePage.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(`[mobile] ${msg.text()}`);
    });
    mobilePage.on('pageerror', (err) => {
      pageErrors.push(`[mobile] ${err.message || String(err)}`);
    });
    mobilePage.on('dialog', async (d) => d.accept());

    await mobilePage.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    await mobilePage.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await mobilePage.goto(url, { waitUntil: 'networkidle0' });
    await wait(600);

    // Mobile 01. Dashboard
    await capture(mobilePage, '01_dashboard', '05_dashboard_mobile.png');
    const mobDashHealth = await checkLayoutHealth(mobilePage, '01_dashboard_mobile');
    layoutChecks.push(mobDashHealth);

    // Mobile 02. Study Planner
    await clickButton(mobilePage, 'Study Planner');
    await capture(mobilePage, '02_study_planner', '05_planner_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '02_study_planner_mobile'));

    // Mobile 03. Sprint Plans
    await clickButton(mobilePage, 'Sprint Plans');
    await capture(mobilePage, '03_sprint_plans', '05_sprint_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '03_sprint_mobile'));

    // Mobile 04. Syllabus
    await clickButton(mobilePage, 'Syllabus & Weightage');
    await capture(mobilePage, '04_syllabus_and_flashcards', '05_syllabus_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '04_syllabus_mobile'));

    // Mobile 05. Practice Split-Pane Collapsible Drawer & Responsive Calculator Check
    await clickButton(mobilePage, 'PYQs & Solutions');
    await mobilePage.select('main select', 'dilr');
    await wait(350);
    await clickButton(mobilePage, 'View Passage / Data');
    await wait(250);
    const mobileDrawerExpanded = await mobilePage.evaluate(() =>
      document.body.innerText.includes('Hide Passage / Data')
    );
    assert(
      'PRAC-07',
      '05_practice_arena',
      'Mobile split-pane collapsible passage drawer toggles open smoothly',
      mobileDrawerExpanded
    );
    await capture(mobilePage, '05_practice_arena', '06_practice_mobile_drawer.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '05_practice_mobile'));

    // Verify Calculator fits cleanly within 390px mobile viewport
    await clickButton(mobilePage, 'Calculator');
    const calcBox = await mobilePage.evaluate(() => {
      const dlg = document.querySelector('[aria-label="CAT On-Screen Calculator"]');
      if (!dlg) return null;
      const r = dlg.getBoundingClientRect();
      return { left: r.left, right: r.right, width: r.width };
    });
    assert(
      'PRAC-08',
      '05_practice_arena',
      'CAT Calculator clamps safely inside 390px mobile viewport',
      Boolean(calcBox && calcBox.left >= 0 && calcBox.right <= 390),
      calcBox ? `left=${Math.round(calcBox.left)}, right=${Math.round(calcBox.right)}` : 'not open'
    );
    await capture(mobilePage, '05_practice_arena', '07_calculator_mobile.png');
    await clickButton(mobilePage, 'Calculator');

    // Mobile 07. Mistake Notebook
    await clickButton(mobilePage, 'Mistake Notebook');
    await wait(300);
    await capture(mobilePage, '07_mistake_notebook', '04_notebook_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '07_mistake_notebook_mobile'));

    // Mobile 08. Mock Scorecards
    await clickButton(mobilePage, 'Mock Scorecards');
    await wait(350);
    await capture(mobilePage, '08_mock_scorecards', '05_mocks_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '08_mock_scorecards_mobile'));

    // Mobile 09. Resources
    await clickButton(mobilePage, 'Resources');
    await wait(300);
    await capture(mobilePage, '09_resources', '02_resources_mobile.png');
    layoutChecks.push(await checkLayoutHealth(mobilePage, '09_resources_mobile'));

    await mobilePage.close();

    // Global Health & Layout Assertions
    assert(
      'SYS-06',
      '10_settings_auth_backup_and_pwa',
      'Zero uncaught page errors or console errors across desktop & mobile E2E passes',
      pageErrors.length === 0 && consoleErrors.length === 0 && failedRequests.length === 0,
      `pageErrors=${pageErrors.length}, consoleErrors=${consoleErrors.length}, failedRequests=${failedRequests.length}`
    );

    const anyHorizontalOverflow = layoutChecks.filter((c) => c.horizontalOverflowPx > 0);
    const anyHeaderClipped = layoutChecks.filter((c) => c.headerClippedControls > 0);
    const anyHeaderOverlap = layoutChecks.filter((c) => c.headerGroupOverlap > 0);
    const anyTabClipped = layoutChecks.filter((c) => c.desktopClippedTabs > 0);
    const anyBrokenImg = layoutChecks.filter((c) => c.brokenImgs > 0);
    assert(
      'SYS-07',
      '10_settings_auth_backup_and_pwa',
      'Zero horizontal overflow, zero header clipping/overlap, & zero broken images across viewports',
      anyHorizontalOverflow.length === 0 &&
        anyHeaderClipped.length === 0 &&
        anyHeaderOverlap.length === 0 &&
        anyTabClipped.length === 0 &&
        anyBrokenImg.length === 0,
      `checked=${layoutChecks.length}, overflows=${anyHorizontalOverflow.length}, headerClipped=${anyHeaderClipped.length}, headerOverlap=${anyHeaderOverlap.length}, tabClipped=${anyTabClipped.length}, brokenImgs=${anyBrokenImg.length}`
    );

    const summaryPayload = {
      timestamp: new Date().toISOString(),
      totalAssertions: assertions.length,
      passed: assertions.filter((a) => a.status === 'PASS').length,
      failed: assertions.filter((a) => a.status === 'FAIL').length,
      assertions,
      layoutChecks,
      consoleErrors,
      pageErrors,
      failedRequests,
      dialogsSeen
    };

    fs.writeFileSync(
      path.join(WORKSPACE_SCREENSHOTS_DIR, 'e2e_results.json'),
      JSON.stringify(summaryPayload, null, 2)
    );
    if (ARTIFACT_SCREENSHOTS_DIR) {
      fs.writeFileSync(
        path.join(ARTIFACT_SCREENSHOTS_DIR, 'e2e_results.json'),
        JSON.stringify(summaryPayload, null, 2)
      );
    }

    console.log('\n================ E2E SUMMARY ================');
    console.log(
      `Passed: ${summaryPayload.passed}/${summaryPayload.totalAssertions} | Failed: ${summaryPayload.failed}`
    );
    if (consoleErrors.length) console.log('Console errors:', consoleErrors);
    if (pageErrors.length) console.log('Page errors:', pageErrors);
    if (failedRequests.length) console.log('Failed requests:', failedRequests);
    if (anyHorizontalOverflow.length) console.log('Overflows:', anyHorizontalOverflow);
    if (anyHeaderClipped.length) console.log('Header clipped:', anyHeaderClipped);
    if (anyTabClipped.length) console.log('Desktop tabs clipped:', anyTabClipped);

    if (summaryPayload.failed > 0) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
    stopServer(server);
  }
}

run()
  .then(() => process.exit(process.exitCode || 0))
  .catch((err) => {
    console.error('E2E suite crashed:', err);
    process.exit(1);
  });
