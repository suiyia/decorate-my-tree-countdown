'use strict';

const DAY = 86400000;
// Round-trip the label to catch dates that JavaScript would roll forward.
function utc(label) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(label)) throw Error('Use a YYYY-MM-DD date.');
  const time = Date.parse(label + 'T00:00:00Z');
  if (!Number.isFinite(time) || iso(time) !== label)
    throw Error('Enter a valid calendar date.');
  return time;
}
// Keep the output in the four-digit year range.
function iso(time) {
  const value = new Date(time).toISOString();
  if (value.startsWith('+'))
    throw Error('Date range extends beyond year 9999.');
  return value.slice(0, 10);
}

// Keep the UI, exported JSON and command-line examples in sync.
function result(value, caption, columns, rows) {
  return { value, caption, columns, rows };
}
// Plan a holiday message reveal with calendar dates for inviting friends, sending a reminder and opening notes.
function calculate(input) {
  if (typeof input !== 'string' || !input.trim() || input.length > 500)
    throw Error('Enter between 1 and 500 characters.');
  input = input.trim();
  const [start, end, extra] = input.split(',').map((s) => s.trim());
  const a = utc(start),
    b = utc(end);
  if (extra !== undefined || a > b)
    throw Error('Choose a reveal date on or after the start date.');
  const days = (b - a) / DAY;
  const plan = [
    [7, 'One week left'],
    [1, 'Last reminder'],
    [0, 'Open the notes'],
  ];
  const rows = plan
    .filter(([n]) => n < days || !n)
    .map(([n, label]) => [label, iso(b - n * DAY), String(n)]);
  if (days) rows.unshift(['Share the link', start, String(days)]);
  return result(
    days === 0 ? 'Today' : days + (days === 1 ? ' night' : ' nights'),
    'Until the reveal · ' + end,
    ['Milestone', 'Date', 'Nights left'],
    rows,
  );
}
if (typeof module !== 'undefined') module.exports = calculate;
