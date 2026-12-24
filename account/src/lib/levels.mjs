/**
 * How far through the degree a learner is, by days of finished work. The Card
 * takes the level's colour. The same steps are in the site's
 * assets/js/profile.js and in the app (Level in Models.swift); change all
 * three together.
 */
export const DEGREE_DAYS = 660;

export const LEVELS = [
  { n: 1, name: 'Begun', from: 0, color: [16, 28, 44] },
  { n: 2, name: 'One Course', from: 15, color: [23, 59, 87] },
  { n: 3, name: 'One Semester', from: 75, color: [21, 59, 44] },
  { n: 4, name: 'Year One', from: 165, color: [74, 26, 38] },
  { n: 5, name: 'The Foundation', from: 330, color: [51, 36, 77] },
  { n: 6, name: 'Year Three', from: 495, color: [79, 53, 18] },
  { n: 7, name: 'The Degree', from: DEGREE_DAYS, color: [138, 106, 31] },
];

export function levelAt(days) {
  let at = LEVELS[0];
  for (const l of LEVELS) if (days >= l.from) at = l;
  return at;
}

/** Distinct course days that hold saved work, from listProgress rows. */
export function daysDone(lessons) {
  const seen = new Set();
  for (const row of lessons || []) {
    const m = String(row.lesson || '').match(/\/courses\/([A-Z]+-\d+)\/day-(\d{2})(?:\.html)?$/);
    if (m) seen.add(`${m[1]}#${m[2]}`);
  }
  return seen.size;
}
