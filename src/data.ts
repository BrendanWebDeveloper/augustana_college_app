// Placeholder content carried over from the HTML prototype.
// Replace with real feeds (events calendar, news, dining menu) when available.

export const term = 'FALL TERM · WEEK 6';

export type Section = 'map' | 'news' | 'events' | 'aces' | 'cafeteria';

export const sections: { route: Section; label: string; note: string }[] = [
  { route: 'map', label: 'Map', note: '104 locations' },
  { route: 'news', label: 'News', note: '2 new' },
  { route: 'events', label: 'Events', note: 'this week' },
  { route: 'aces', label: 'Augie Aces', note: 'campus rides' },
  { route: 'cafeteria', label: 'Cafeteria Menu', note: 'today' },
];

// Decoded from the QR code printed on assets/campus-map.jpg ("Scan for online interactive map").
export const interactiveMapUrl = 'https://map.concept3d.com/?id=415#!ct/17279';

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

// Source: https://www.augustana.edu/student-life/groups/aces (checked Nov 2026)
export const aces = {
  lead: 'Augustana College Express Service — free rides around campus.',
  phone: '309-794-7550',
  details: [
    { label: 'Hours', text: 'Every night', meta: '6:00p – 12:30a' },
    { label: 'Area', text: '28th St to 45th St', meta: '5th Ave to 14th Ave' },
    { label: 'Bring', text: 'Your Augustana ID', meta: 'Drivers will ask to see it' },
    { label: 'Note', text: 'Groups of 2 or fewer', meta: 'No pickups or drop-offs at businesses' },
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
