export const MOCK_CATEGORIES = [
  {
    id: 'c1',
    name: 'Cleaning & maid service',
    slug: 'cleaning',
    image: '/cleaning.png',
    description: 'Professional cleaning for your home',
    rating: 4.8,
    reviews: '14,600',
    services: [{ id: 's1', name: 'General Cleaning', price: 499, time: '2 hrs', rating: 4.8 }]
  },
  {
    id: 'c2',
    name: 'Pest control',
    slug: 'pest-control',
    image: '/pest.png',
    description: 'Effective pest management solutions',
    rating: 4.8,
    reviews: '14,600',
    services: [{ id: 's2', name: 'Full Home Pest Control', price: 1299, time: '3 hrs', rating: 4.9 }]
  },
  {
    id: 'c3',
    name: 'Everything moving',
    slug: 'moving',
    image: '/moving.png',
    description: 'Safe and efficient moving services',
    rating: 4.8,
    reviews: '14,600',
    services: [{ id: 's3', name: 'Home Shift', price: 4999, time: '6 hrs', rating: 4.7 }]
  },
  {
    id: 'c4',
    name: 'Handyman',
    slug: 'handyman',
    image: '/handyman.png',
    description: 'Reliable repairs and maintenance',
    rating: 4.8,
    reviews: '14,600',
    services: [{ id: 's4', name: 'Hourly Repair', price: 250, time: '1 hr', rating: 4.8 }]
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
