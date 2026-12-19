/**
 * RFC 5545 iCalendar (.ics) generator for SRS mistake re-test reminders,
 * R-E-S-T weekly study sessions, and upcoming mock test slots.
 */

const DAY_ID_TO_JS_DAY = {
  sun: 0,
  mon: 1,
  tue: 2,
  wed: 3,
  thu: 4,
  fri: 5,
  sat: 6
};

/**
 * Escapes special iCalendar text characters per RFC 5545.
 */
export const escapeIcsText = (value = '') =>
  String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');

/**
 * Formats a YYYY-MM-DD date string and HH:MM time into floating iCalendar timestamp YYYYMMDDTHHMMSS.
 */
export const formatIcsLocalDateTime = (dateStr, hour = 8, minute = 0) => {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1, hour, minute, 0);
  const pad = (n) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}${pad(dt.getMonth() + 1)}${pad(dt.getDate())}T${pad(dt.getHours())}${pad(dt.getMinutes())}00`;
};

/**
 * Adds whole calendar days to a YYYY-MM-DD string safely using local noon.
 */
export const addDaysToDateStr = (dateStr, days) => {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
  dt.setDate(dt.getDate() + days);
  const pad = (n) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
};

/**
 * Serializes a list of normalized calendar event objects into valid RFC 5545 .ics content.
 */
export const generateIcsCalendarContent = (
  events = [],
  { calendarName = 'AptiPrep Study Reminders' } = {}
) => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const dtStamp = `${now.getUTCFullYear()}${pad(now.getUTCMonth() + 1)}${pad(now.getUTCDate())}T${pad(now.getUTCHours())}${pad(now.getUTCMinutes())}${pad(now.getUTCSeconds())}Z`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//AptiPrep Elite Hub//Study Scheduler//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`
  ];

  events.forEach((evt, idx) => {
    const startDt =
      evt.startDateTime || formatIcsLocalDateTime(evt.dateStr, evt.hour ?? 8, evt.minute ?? 0);
    const durationMins = Number(evt.durationMinutes) || 30;
    const endHourTotal = (evt.hour ?? 8) * 60 + (evt.minute ?? 0) + durationMins;
    const endDt =
      evt.endDateTime ||
      formatIcsLocalDateTime(evt.dateStr, Math.floor(endHourTotal / 60) % 24, endHourTotal % 60);

    lines.push(
      'BEGIN:VEVENT',
      `UID:${escapeIcsText(evt.uid || `aptiprep-${idx}-${startDt}@aptiprep.local`)}`,
      `DTSTAMP:${dtStamp}`,
      `DTSTART:${startDt}`,
      `DTEND:${endDt}`,
      `SUMMARY:${escapeIcsText(evt.summary || 'Study Session')}`,
      `DESCRIPTION:${escapeIcsText(evt.description || '')}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  return `${lines.join('\r\n')}\r\n`;
};

/**
 * Builds grouped daily calendar events for pending SRS mistake re-test reviews.
 * Uses MistakeNotebook's `notebookQuestions` + `retestAttempts` (and falls back cleanly
 * if only `retestAttempts` entries exist).
 */
export const buildSrsReviewEvents = ({
  retestAttempts = {},
  questions = [],
  todayDateStr,
  activeExamId = 'cat'
}) => {
  const today = todayDateStr || new Date().toISOString().split('T')[0];
  const questionMap = new Map(questions.map((q) => [q.id, q]));
  const candidateIds =
    questions.length > 0 ? questions.map((q) => q.id) : Object.keys(retestAttempts || {});
  const groupedByDate = new Map();

  candidateIds.forEach((qid) => {
    const state = retestAttempts?.[qid];
    if (state?.status === 'mastered') return;

    const rawDue = state?.nextReviewDate || today;
    const clampedDate = rawDue < today ? today : rawDue;
    const q = questionMap.get(qid);
    const qExamId =
      q?.examId || (qid.startsWith('xat-') ? 'xat' : qid.startsWith('gmat-') ? 'gmat' : 'cat');

    if (!groupedByDate.has(clampedDate)) {
      groupedByDate.set(clampedDate, []);
    }
    groupedByDate.get(clampedDate).push({
      qid,
      examId: qExamId.toUpperCase(),
      topicName: q?.topicName || 'Saved Mistake',
      intervalDays: state?.intervalDays || 3
    });
  });

  return [...groupedByDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([dateStr, items]) => ({
      uid: `srs-${activeExamId}-${dateStr}@aptiprep.local`,
      dateStr,
      hour: 8,
      minute: 30,
      durationMinutes: Math.max(20, Math.min(90, items.length * 10)),
      summary: `SRS Mistake Re-test (${items.length} ${items.length === 1 ? 'Question' : 'Questions'})`,
      description: [
        `Scheduled blind re-tests in AptiPrep (${items.length} due):`,
        ...items.map(
          (item) => `- [${item.examId}] ${item.topicName} (${item.qid}, ${item.intervalDays}d box)`
        )
      ].join('\n')
    }));
};

/**
 * Maps weekly R-E-S-T planner tasks + mock slots onto the next 7 calendar days + optional exam date.
 */
export const buildStudyScheduleEvents = ({
  weeklyPlan = [],
  todayDateStr,
  activeExamId = 'cat',
  examTargetDate = ''
}) => {
  const today = todayDateStr || new Date().toISOString().split('T')[0];
  const [y, m, d] = today.split('-').map(Number);
  const baseDate = new Date(y, (m || 1) - 1, d || 1, 12, 0, 0);
  const baseJsDay = baseDate.getDay();

  const events = [];

  weeklyPlan.forEach((day) => {
    const targetJsDay = DAY_ID_TO_JS_DAY[day.dayId];
    if (targetJsDay === undefined) return;
    const offset = (targetJsDay - baseJsDay + 7) % 7;
    const eventDate = addDaysToDateStr(today, offset);
    const pendingTasks = (day.tasks || []).filter((t) => !t.completed);
    if (pendingTasks.length === 0) return;

    const hasMock = pendingTasks.some(
      (t) => t.pillar === 'test' || t.section === 'mock' || /mock/i.test(t.title)
    );
    const totalMinutes = pendingTasks.reduce((sum, t) => sum + (Number(t.minutes) || 30), 0);

    events.push({
      uid: `planner-${activeExamId}-${day.dayId}-${eventDate}@aptiprep.local`,
      dateStr: eventDate,
      hour: hasMock ? 9 : 19,
      minute: 0,
      durationMinutes: Math.max(30, Math.min(240, totalMinutes)),
      summary: `${hasMock ? '[Mock Slot] ' : ''}${activeExamId.toUpperCase()} Study: ${day.dayName || day.dayLabel || day.dayId} (${day.theme || 'R-E-S-T'})`,
      description: pendingTasks
        .map(
          (t) =>
            `- [${(t.pillar || 'revise').toUpperCase()} | ${(t.section || 'mixed').toUpperCase()} | ${t.minutes || 30}m] ${t.title}`
        )
        .join('\n')
    });
  });

  if (examTargetDate && /^\d{4}-\d{2}-\d{2}$/.test(examTargetDate)) {
    events.push({
      uid: `exam-day-${activeExamId}-${examTargetDate}@aptiprep.local`,
      dateStr: examTargetDate,
      hour: 8,
      minute: 0,
      durationMinutes: 180,
      summary: `${activeExamId.toUpperCase()} Exam Target Day`,
      description: `Scheduled target exam date for ${activeExamId.toUpperCase()} configured in AptiPrep.`
    });
  }

  return events.sort((a, b) => a.dateStr.localeCompare(b.dateStr));
};

/**
 * Triggers a client-side .ics file download in the browser.
 */
export const downloadIcsFile = (filename, icsContent) => {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
