// Opulent Agent's mark: five annular segments on a 16×16 box, drawn from the Opulent ring. While the agent works,
// the segments glow in the accent one after another around the ring. The Mac and phone apps draw it from this.

/** The loop, in seconds, that each segment's glow repeats on. */
export const MARK_LOOP = 2.4;

const PETALS = [
  'M8.44 0.86A7.15 7.15 0 0 1 14.65 5.38L11.77 6.52A4.05 4.05 0 0 0 8.25 3.96Z',
  'M14.92 6.21A7.15 7.15 0 0 1 12.55 13.52L10.58 11.13A4.05 4.05 0 0 0 11.92 6.99Z',
  'M11.84 14.03A7.15 7.15 0 0 1 4.16 14.03L5.82 11.42A4.05 4.05 0 0 0 10.18 11.42Z',
  'M3.45 13.52A7.15 7.15 0 0 1 1.08 6.21L4.08 6.99A4.05 4.05 0 0 0 5.42 11.13Z',
  'M1.35 5.38A7.15 7.15 0 0 1 7.56 0.86L7.75 3.96A4.05 4.05 0 0 0 4.23 6.52Z',
];

/** The segments clockwise from the top: each one's path and its glow phase in the loop. */
export const MARK_PETALS = PETALS.map((d, i) => ({ i, d, phase: i / PETALS.length }));
