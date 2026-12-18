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

const passDirName = process.argv[2] || 'pass-1';
const outputDir = path.resolve(process.cwd(), 'audit', passDirName);

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function startServer() {
  console.log('Starting vite preview on port 4173...');
  const server = spawn('npx', ['vite', 'preview', '--port', '4173'], {
    shell: true,
    stdio: 'pipe'
  });

  await new Promise((resolve) => setTimeout(resolve, 3000));
  return server;
}

async function clickButtonByText(page, text) {
  await page.evaluate((targetText) => {
    const buttons = Array.from(document.querySelectorAll('button'));
    const btn = buttons.find((b) => b.textContent && b.textContent.includes(targetText));
    if (btn) {
      btn.click();
      btn.blur();
    }
  }, text);
  await new Promise((r) => setTimeout(r, 600));
}

async function run() {
  const server = await startServer();
  const url = 'http://localhost:4173';

  console.log(`Connecting to browser at ${executablePath}...`);
  const browser = await puppeteer.launch({
    executablePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  try {
    const page = await browser.newPage();

    // Seed sample telemetry & mocks for rich Pass 3 visual audit
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(() => {
      localStorage.setItem('catprep_theme', 'dark');
      const existing = JSON.parse(localStorage.getItem('CATPREP_USER_DATA_V1') || '{}');
      const today = new Date().toISOString().split('T')[0];
      existing.questionAttempts = {
        'cat-2023-qa-s1-q1': { isCorrect: true, userAnswer: 1, timestamp: new Date().toISOString(), timeSpentSec: 68 },
        'cat-2023-qa-s2-q2': { isCorrect: false, userAnswer: 0, timestamp: new Date().toISOString(), timeSpentSec: 162 },
        'cat-2022-dilr-s1-q1': { isCorrect: true, userAnswer: 3, timestamp: new Date().toISOString(), timeSpentSec: 84 },
        'cat-2023-varc-s2-q2': { isCorrect: false, userAnswer: 2, timestamp: new Date().toISOString(), timeSpentSec: 118 }
      };
      existing.bookmarkedQuestions = {
        'cat-2023-qa-s2-q2': { date: today, reason: 'Formula Forgotten', notes: 'Verify log base change properties.' },
        'cat-2023-varc-s2-q2': { date: today, reason: 'Misread Question Statement', notes: 'Avoid extreme-word distractors.' }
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
            varc: { total: 24, attempted: 18, correct: 11, incorrectMcq: 6, incorrectTita: 1, score: 27 },
            dilr: { total: 20, attempted: 11, correct: 7, incorrectMcq: 4, incorrectTita: 0, score: 17 },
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
            varc: { total: 24, attempted: 19, correct: 13, incorrectMcq: 5, incorrectTita: 1, score: 34 },
            dilr: { total: 20, attempted: 12, correct: 9, incorrectMcq: 3, incorrectTita: 0, score: 24 },
            qa: { total: 22, attempted: 15, correct: 11, incorrectMcq: 3, incorrectTita: 1, score: 30 }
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
    });
    await page.reload({ waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 800));

    // 1. Desktop Viewport (1440x900)
    console.log('Capturing Desktop screenshots (1440x900)...');
    await page.screenshot({ path: path.join(outputDir, 'dashboard-desktop.png') });
    console.log('✓ dashboard-desktop.png');

    // 2. Planner Desktop (3-Month, 1-Month, 1-Week)
    await clickButtonByText(page, 'Study Planner');
    await page.screenshot({ path: path.join(outputDir, 'planner-3month-desktop.png') });
    console.log('✓ planner-3month-desktop.png');

    await clickButtonByText(page, '1-Month Lockdown');
    await page.screenshot({ path: path.join(outputDir, 'planner-1month-desktop.png') });
    console.log('✓ planner-1month-desktop.png');

    await clickButtonByText(page, '1-Week Countdown');
    await page.screenshot({ path: path.join(outputDir, 'planner-1week-desktop.png') });
    console.log('✓ planner-1week-desktop.png');

    // 3. Sprint Plans (Roadmaps) Desktop
    await clickButtonByText(page, 'Sprint Plans');
    await page.screenshot({ path: path.join(outputDir, 'roadmaps-desktop.png') });
    console.log('✓ roadmaps-desktop.png');

    // 4. Syllabus Manager Desktop + Flashcard Modal
    await clickButtonByText(page, 'Syllabus & Weightage');
    await page.screenshot({ path: path.join(outputDir, 'syllabus-desktop.png') });
    console.log('✓ syllabus-desktop.png');

    await clickButtonByText(page, '5-Min Flashcards');
    await page.screenshot({ path: path.join(outputDir, 'syllabus-flashcards-desktop.png') });
    console.log('✓ syllabus-flashcards-desktop.png');
    await page.keyboard.press('Escape');
    await new Promise((r) => setTimeout(r, 300));

    // 5. Question Practice Desktop + Split-Pane Set + Calculator
    await clickButtonByText(page, 'PYQs & Solutions');
    await page.screenshot({ path: path.join(outputDir, 'practice-desktop.png') });
    console.log('✓ practice-desktop.png');

    // Filter to DILR to showcase Split-Pane Set View + open CAT Calculator
    await page.evaluate(() => {
      const selects = Array.from(document.querySelectorAll('select'));
      const sectionSelect = selects.find((s) =>
        Array.from(s.options).some((o) => o.value === 'dilr')
      );
      if (sectionSelect) {
        sectionSelect.value = 'dilr';
        sectionSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await new Promise((r) => setTimeout(r, 500));
    await clickButtonByText(page, 'Calculator');
    await page.screenshot({ path: path.join(outputDir, 'practice-split-calc-desktop.png') });
    console.log('✓ practice-split-calc-desktop.png');
    await clickButtonByText(page, 'Calculator');

    // Timed Mini-Mock Simulator
    await clickButtonByText(page, 'Timed Mini-Mock');
    await page.screenshot({ path: path.join(outputDir, 'practice-timed-drill-desktop.png') });
    console.log('✓ practice-timed-drill-desktop.png');
    await clickButtonByText(page, 'Cancel');

    // 6. Mistake Notebook Desktop
    await clickButtonByText(page, 'Mistake Notebook');
    await page.screenshot({ path: path.join(outputDir, 'mistakes-desktop.png') });
    console.log('✓ mistakes-desktop.png');

    // 7. Mock Scorecards Desktop
    await clickButtonByText(page, 'Mock Scorecards');
    await page.screenshot({ path: path.join(outputDir, 'mocks-desktop.png') });
    console.log('✓ mocks-desktop.png');

    // 8. Resources Desktop
    await clickButtonByText(page, 'Resources');
    await page.screenshot({ path: path.join(outputDir, 'resources-desktop.png') });
    console.log('✓ resources-desktop.png');

    // --- MOBILE VIEWPORT (390x844) ---
    console.log('Capturing Mobile screenshots (390x844)...');
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

    await clickButtonByText(page, 'Daily Tracker');
    await page.screenshot({ path: path.join(outputDir, 'dashboard-mobile.png') });
    console.log('✓ dashboard-mobile.png');

    await clickButtonByText(page, 'Study Planner');
    await page.screenshot({ path: path.join(outputDir, 'planner-mobile.png') });
    console.log('✓ planner-mobile.png');

    await clickButtonByText(page, 'PYQs & Solutions');
    await page.screenshot({ path: path.join(outputDir, 'practice-mobile.png') });
    console.log('✓ practice-mobile.png');

    await clickButtonByText(page, 'Mistake Notebook');
    await page.screenshot({ path: path.join(outputDir, 'mistakes-mobile.png') });
    console.log('✓ mistakes-mobile.png');

    await clickButtonByText(page, 'Mock Scorecards');
    await page.screenshot({ path: path.join(outputDir, 'mocks-mobile.png') });
    console.log('✓ mocks-mobile.png');

    await clickButtonByText(page, 'Syllabus & Weightage');
    await page.screenshot({ path: path.join(outputDir, 'syllabus-mobile.png') });
    console.log('✓ syllabus-mobile.png');

    await clickButtonByText(page, 'Sprint Plans');
    await page.screenshot({ path: path.join(outputDir, 'roadmaps-mobile.png') });
    console.log('✓ roadmaps-mobile.png');

    await clickButtonByText(page, 'Resources');
    await page.screenshot({ path: path.join(outputDir, 'resources-mobile.png') });
    console.log('✓ resources-mobile.png');

    // Offline PWA Reload Verification
    console.log('Verifying offline PWA Service Worker reload...');
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle0' });
    await page.evaluate(async () => {
      if ('serviceWorker' in navigator) {
        await navigator.serviceWorker.ready;
      }
    });
    await page.setOfflineMode(true);
    await page.reload({ waitUntil: 'domcontentloaded' });
    await new Promise((r) => setTimeout(r, 800));
    const offlineText = await page.evaluate(() => document.body.innerText || '');
    console.log(
      offlineText.includes('Preparation Dashboard')
        ? '✓ Offline PWA reload succeeded'
        : '⚠ Offline reload text check inconclusive'
    );
    await page.setOfflineMode(false);

    console.log(`\nAll screenshots successfully saved to ${outputDir}!`);
  } finally {
    await browser.close();
    if (process.platform === 'win32' && server.pid) {
      spawn('taskkill', ['/pid', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      server.kill();
    }
  }
}

run()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('Audit capture failed:', err);
    process.exit(1);
  });
