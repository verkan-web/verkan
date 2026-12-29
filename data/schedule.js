// When verkan is usually around. Times are in Toronto time (ET).
//
// days: 0 = Sunday, 1 = Monday, 2 = Tuesday ... 6 = Saturday
// busyDays: days you're still around but slower to reply.
// offBlocks: regular times you're away. start/end are 24-hour clock hours.

export const schedule = {
  timezone: "America/Toronto",
  tzLabel: "ET",
  busyDays: [6, 0], // Saturday and Sunday
  offBlocks: [{ day: 2, start: 18, end: 21 }], // Tuesday, 6 PM to 9 PM
};
