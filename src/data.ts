// Fixed content for the app. News, Events, the Cafeteria Menu and the term in the header are live:
// see src/feed.ts and scripts/.

export type Section = 'map' | 'news' | 'events' | 'aces' | 'cafeteria';

export const sections: { route: Section; label: string; note: string }[] = [
  { route: 'map', label: 'Map', note: '104 locations' },
  { route: 'news', label: 'News', note: 'from augustana.edu' },
  { route: 'events', label: 'Events', note: 'from augustana.edu' },
  { route: 'aces', label: 'Augie Aces', note: 'campus rides' },
  { route: 'cafeteria', label: 'Cafeteria Menu', note: 'today' },
];

// Decoded from the QR code printed on assets/campus-map.jpg ("Scan for online interactive map").
export const interactiveMapUrl = 'https://map.concept3d.com/?id=415#!ct/17279';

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

// Gerber stations with a standing selection, which the daily menu (src/menu.ts) never lists.
// Source: https://www.augustana.edu/student-life/residential-life/dining/locations (checked Dec 2026)
export const everydayStations = [
  { station: 'Breakfast Bar', serves: 'Open all day: cereals, bagels, muffins, waffles and more' },
  { station: 'Green Creations', serves: 'Salad bar, sandwiches and wraps, housemade soups, fruit and yogurt bar' },
  { station: 'Söt', serves: 'Fresh pastries and desserts from the college bakery' },
  { station: 'Drinks', serves: 'Juices, milk, sodas, coffee and teas' },
];
