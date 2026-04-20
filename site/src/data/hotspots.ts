/**
 * Hotspots for the Old Las Palmas / Palm Springs interactive map.
 *
 * Coordinates are in a normalized 0–100 grid positioned over the custom
 * illustrated map. (0,0) is top-left; (100,100) is bottom-right.
 * We've placed 448 Hermosa Place roughly in the upper-central Old Las Palmas
 * district and positioned real landmarks around it, loosely mapping to their
 * relative compass bearings and distances. This is an editorial interpretation,
 * not a survey-grade overlay.
 */

export type Category =
  | 'dining'
  | 'culture'
  | 'wellness'
  | 'outdoor'
  | 'shopping'
  | 'nightlife';

export type Hotspot = {
  id: string;
  name: string;
  category: Category;
  blurb: string;
  distance: string; // walking/drive time from the house
  tag?: string;     // short style tag
  x: number;        // 0–100
  y: number;        // 0–100
};

export const categoryMeta: Record<Category, { label: string; color: string; accent: string }> = {
  dining:    { label: 'Dining',     color: '#a44a32', accent: '#c97a4a' },
  culture:   { label: 'Culture',    color: '#6b7148', accent: '#a3ad8c' },
  wellness:  { label: 'Wellness',   color: '#8a7a5e', accent: '#b8965b' },
  outdoor:   { label: 'Outdoor',    color: '#3d5a3d', accent: '#7a9b6f' },
  shopping:  { label: 'Shopping',   color: '#7a4e3e', accent: '#b85c3d' },
  nightlife: { label: 'Nightlife',  color: '#2a3a5a', accent: '#6b7fa3' },
};

export const hotspots: Hotspot[] = [
  // The house itself — central anchor
  {
    id: 'home',
    name: '448 Hermosa Place',
    category: 'culture',
    blurb: 'Your residence for the week. Built 1949. Restored 2024.',
    distance: '—',
    tag: 'Home',
    x: 50, y: 40,
  },

  // Dining
  { id: 'mrlyons',  name: "Mr Lyons Steakhouse", category: 'dining', blurb: 'Dim booths, martinis, dry-aged bone-in ribeye. Reservations required.', distance: '7 min walk', tag: 'Classic', x: 52, y: 63 },
  { id: 'workshop', name: 'Workshop Kitchen + Bar', category: 'dining', blurb: 'Concrete arches, seasonal menu. James Beard–nominated design.', distance: '8 min walk', tag: 'Chef-driven', x: 58, y: 65 },
  { id: 'purple',   name: 'The Purple Palm', category: 'dining', blurb: 'Poolside lunches at the Colony Palms. Palms, oysters, rosé.', distance: '5 min walk', tag: 'Al fresco', x: 42, y: 48 },
  { id: 'tropi',    name: 'Tropicale', category: 'dining', blurb: 'Mid-century supper club. Live jazz on the patio most evenings.', distance: '3 min drive', tag: 'Supper club', x: 60, y: 58 },
  { id: 'farm',     name: 'Farm', category: 'dining', blurb: 'French country breakfasts in a courtyard in La Plaza. Bring a book.', distance: '4 min drive', tag: 'Breakfast', x: 55, y: 69 },

  // Culture
  { id: 'psmuseum', name: 'Palm Springs Art Museum', category: 'culture', blurb: 'Chihuly glass, Warhols, and a sculpture garden tucked at the foot of San Jacinto.', distance: '4 min drive', tag: 'Must-see', x: 32, y: 54 },
  { id: 'kaufmann', name: 'Kaufmann House', category: 'culture', blurb: 'Neutra’s 1946 masterpiece. Exterior only — but worth every walk-by.', distance: '6 min drive', tag: 'Mid-century', x: 68, y: 28 },
  { id: 'racquet',  name: 'The Racquet Club', category: 'culture', blurb: 'Old Hollywood’s original clubhouse. Currently restoring; tours by arrangement.', distance: '5 min drive', tag: 'Heritage', x: 74, y: 22 },
  { id: 'annenberg', name: 'Sunnylands', category: 'culture', blurb: 'The Annenberg estate and gardens. A reservation trip worth the 20-minute drive.', distance: '22 min drive', tag: 'Gardens', x: 86, y: 72 },

  // Wellness
  { id: 'twobunch', name: 'Two Bunch Palms', category: 'wellness', blurb: 'Mineral grotto and a century of desert-soaking ritual. Day passes book fast.', distance: '18 min drive', tag: 'Soak', x: 86, y: 16 },
  { id: 'parker',   name: 'The Parker Spa', category: 'wellness', blurb: 'Jonathan Adler’s pink-and-green dream. Book the Palm Springs Yucca Scrub.', distance: '8 min drive', tag: 'Spa', x: 74, y: 68 },
  { id: 'kimpton',  name: 'Estrella Spa · Kimpton', category: 'wellness', blurb: 'Quiet indoor-outdoor treatments in a pink adobe sanctuary.', distance: '4 min drive', tag: 'Quiet', x: 45, y: 56 },
  { id: 'yoga',     name: 'Bhakti Yoga Shala', category: 'wellness', blurb: 'Candlelit vinyasa in a mid-century bungalow on Palm Canyon.', distance: '5 min walk', tag: 'Practice', x: 48, y: 58 },

  // Outdoor
  { id: 'indiancyn', name: 'Indian Canyons', category: 'outdoor', blurb: 'Palm oases, native trails, and Agua Caliente heritage. Go early.', distance: '12 min drive', tag: 'Trails', x: 46, y: 90 },
  { id: 'tram',     name: 'Aerial Tramway', category: 'outdoor', blurb: '10,834-ft San Jacinto in a rotating gondola. Cooler at the top.', distance: '10 min drive', tag: 'Views', x: 12, y: 42 },
  { id: 'tahquitz', name: 'Tahquitz Canyon', category: 'outdoor', blurb: 'A 2-hour loop past a 60-foot waterfall. Ranger-guided options.', distance: '8 min drive', tag: 'Waterfall', x: 28, y: 82 },
  { id: 'joshua',   name: 'Joshua Tree Nat’l Park', category: 'outdoor', blurb: 'A reverent day trip. Arrive before dawn for Key’s View.', distance: '55 min drive', tag: 'Day trip', x: 92, y: 10 },
  { id: 'demuth',   name: 'Demuth Park Sunrise', category: 'outdoor', blurb: 'Wide desert sky, sunrise birders, and the best empty path in town.', distance: '7 min drive', tag: 'Sunrise', x: 80, y: 84 },

  // Shopping
  { id: 'uptown',   name: 'Uptown Design District', category: 'shopping', blurb: 'Modernway, Shag, and a block of curated vintage. Wear good shoes.', distance: '3 min drive', tag: 'Design', x: 60, y: 24 },
  { id: 'trina',    name: 'Trina Turk Boutique', category: 'shopping', blurb: 'Iconic Palm Springs color and Albert Frey architecture.', distance: '5 min drive', tag: 'Fashion', x: 63, y: 30 },
  { id: 'just',     name: 'Just Fabulous', category: 'shopping', blurb: 'Photo books, monographs, and desert-centric small press.', distance: '4 min drive', tag: 'Books', x: 57, y: 52 },
  { id: 'farm_mkt', name: 'Certified Farmers’ Market', category: 'shopping', blurb: 'Saturdays, downtown. Dates, citrus, desert honey. Cash helps.', distance: '4 min drive', tag: 'Saturdays', x: 52, y: 76 },

  // Nightlife
  { id: 'bootlegger', name: 'Bootlegger Tiki', category: 'nightlife', blurb: 'Daily 5–7 pm rum flights in a 1953 bar. Small. Perfect.', distance: '5 min walk', tag: 'Tiki', x: 45, y: 64 },
  { id: 'seymour',   name: 'Seymour’s', category: 'nightlife', blurb: 'Hidden cocktail room behind a restaurant door. Ask the host.', distance: '6 min walk', tag: 'Speakeasy', x: 50, y: 70 },
  { id: 'colony',    name: 'The Colony Palms Bar', category: 'nightlife', blurb: 'The hotel that Al Wertheimer built. Shag carpet, pink walls, quiet.', distance: '5 min walk', tag: 'Low-lit', x: 42, y: 50 },
];
