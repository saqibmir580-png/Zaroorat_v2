export const MOCK_CATEGORIES = [
  {
    id: 'c1',
    name: 'Electrician',
    slug: 'electrician',
    image: 'https://images.unsplash.com/photo-1660330590022-9f4ff56b63f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpY2lhbiUyMHdvcmtpbmclMjBob21lfGVufDF8fHx8MTc3Njk2ODU3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Expert electrical repairs and installations',
    services: [
      { id: 's1', name: 'Fan Repair', price: 299, time: '45 mins', rating: 4.8 },
      { id: 's2', name: 'Switchboard Installation', price: 199, time: '30 mins', rating: 4.9 },
    ]
  },
  {
    id: 'c2',
    name: 'Plumber',
    slug: 'plumber',
    image: 'https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbHVtYmVyJTIwcmVwYWlyaW5nJTIwcGlwZXxlbnwxfHx8fDE3NzY5Njg1ODN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Reliable plumbing solutions and fixes',
    services: [
      { id: 's3', name: 'Tap Repair', price: 149, time: '30 mins', rating: 4.7 },
      { id: 's4', name: 'Pipe Leakage Fix', price: 399, time: '1 hr', rating: 4.8 },
    ]
  },
  {
    id: 'c3',
    name: 'AC Service & Repair',
    slug: 'ac-service',
    image: 'https://images.unsplash.com/photo-1661745797171-ac2861891e12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYyUyMHNlcnZpY2UlMjByZXBhaXIlMjB0ZWNobmljaWFufGVufDF8fHx8MTc3Njk2ODU4OXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Keep your AC running efficiently',
    services: [
      { id: 's5', name: 'AC Deep Clean', price: 799, time: '1.5 hrs', rating: 4.9 },
      { id: 's6', name: 'Gas Refill', price: 1499, time: '1 hr', rating: 4.6 },
    ]
  }
];

// MVP launch is strictly single-city. Keep future cities separately for expansion planning.
export const MVP_CITY = 'Srinagar';

export const MOCK_CITIES = [MVP_CITY];

export const FUTURE_CITY_ROADMAP = ['Jammu', 'Delhi', 'Mumbai', 'Bangalore'];

export const MVP_CITY_OPTIONS = MOCK_CITIES.map((city) => ({
  label: city,
  value: city,
}));

export const MVP_CATEGORY_OPTIONS = MOCK_CATEGORIES.map((category) => ({
  label: category.name,
  value: category.slug,
}));
