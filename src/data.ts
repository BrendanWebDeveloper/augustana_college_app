// Placeholder content carried over from the HTML prototype.
// Replace with real feeds (events calendar, news, dining menu) when available.

export const term = 'FALL TERM · WEEK 6';

export type Section = 'map' | 'news' | 'events' | 'aces' | 'cafeteria';

export const sections: { route: Section; label: string; note: string }[] = [
  { route: 'map', label: 'Map', note: '12 buildings' },
  { route: 'news', label: 'News', note: '2 new' },
  { route: 'events', label: 'Events', note: 'this week' },
  { route: 'aces', label: 'Augie Aces', note: '240 pts' },
  { route: 'cafeteria', label: 'Cafeteria Menu', note: 'today' },
];

export const news = [
  {
    tag: 'CAMPUS',
    head: 'Library extends weekend hours starting next month',
    dek: 'Founders Library will stay open until 2a on Fridays and Saturdays through the end of term.',
  },
  {
    tag: 'ATHLETICS',
    head: 'Soccer clinches conference semifinal spot',
    dek: "A late goal in the final minutes secured Augustana's place in next week's bracket.",
  },
  {
    tag: 'ACADEMICS',
    head: 'Registration for spring term opens Monday',
    dek: 'Advising holds must be cleared before students can enroll in courses.',
  },
];

export const events = [
  { day: '13', mon: 'OCT', title: "Women's Volleyball vs. Benedictine", time: '6:00p' },
  { day: '14', mon: 'OCT', title: "Women's Soccer vs. Knox", time: '7:00p' },
  { day: '14', mon: 'OCT', title: "Guest artist recital: Matt Wilson's Leap Day Trio", time: '7:30p' },
  { day: '15', mon: 'OCT', title: 'Ruthie Bolton: Learning How to Win The Right Way', time: '7:00p' },
  { day: '16', mon: 'OCT', title: 'Trunk or Treat', time: '4:30p' },
  { day: '17', mon: 'OCT', title: 'Cross-Country Augustana Interregional Invitational', time: '11:00a' },
];

export const aces = {
  lead: 'Augie Aces — your campus rewards',
  rows: [
    { pts: '240', title: 'Current balance', meta: 'Silver tier · 60 pts to Gold' },
    { pts: '50', title: 'Free coffee, campus café', meta: 'Redeem at checkout' },
    { pts: '150', title: 'Augustana hoodie', meta: 'Campus bookstore' },
  ],
};

export const cafeteria = {
  lead: 'Dining Commons — Tuesday, October 6',
  meals: [
    { meal: 'Lunch', name: 'Grilled Chicken Bowl', where: 'Dining Commons · 11a–2p' },
    { meal: 'Lunch', name: 'Roasted Veggie Pasta', where: 'Dining Commons · 11a–2p' },
    { meal: 'Dinner', name: 'Taco Bar', where: 'Dining Commons · 5p–8p' },
  ],
};
