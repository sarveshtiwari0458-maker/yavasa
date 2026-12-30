export type Stay = {
  id: string
  name: string
  location: string
  region: string
  kind: string
  price: number
  rating: number
  reviews: number
  guests: number
  bedrooms: number
  beds: number
  baths: number
  description: string
  host: string
}

export const stays: Stay[] = [
  {
    id: 'casa-miragem', name: 'Casa Miragem', location: 'Assagao, Goa', region: 'Goa', kind: 'Villa', price: 12800,
    rating: 4.92, reviews: 87, guests: 4, bedrooms: 2, beds: 2, baths: 2,
    description: 'A quiet two-bedroom villa surrounded by palms and old Goan lanes. Built for long breakfasts, pool afternoons and slow evenings under the garden lights.', host: 'Arjun',
  },
  {
    id: 'glass-house', name: 'The Glass House', location: 'Manali, Himachal Pradesh', region: 'Manali', kind: 'Cabin', price: 18400,
    rating: 4.98, reviews: 52, guests: 4, bedrooms: 2, beds: 2, baths: 2,
    description: 'A glass-fronted mountain cabin with forest views, generous daylight and a warm interior designed for crisp mornings.', host: 'Meera',
  },
  {
    id: 'haveli-no-7', name: 'Haveli No. 7', location: 'Jaipur, Rajasthan', region: 'Jaipur', kind: 'Heritage', price: 9600,
    rating: 4.89, reviews: 34, guests: 3, bedrooms: 2, beds: 2, baths: 2,
    description: 'An intimate heritage home with courtyards, old stonework and a calm rhythm just beyond Jaipur’s busy streets.', host: 'Kabir',
  },
  {
    id: 'fern-house', name: 'The Fern House', location: 'Coorg, Karnataka', region: 'Coorg', kind: 'House', price: 11200,
    rating: 4.91, reviews: 44, guests: 4, bedrooms: 2, beds: 2, baths: 2,
    description: 'A forest-edge stay with filtered light, green views and an easy connection to coffee country.', host: 'Nisha',
  },
  {
    id: 'coast-house', name: 'The Coast House', location: 'Alibaug, Maharashtra', region: 'Alibaug', kind: 'Villa', price: 14500,
    rating: 4.88, reviews: 29, guests: 6, bedrooms: 3, beds: 3, baths: 3,
    description: 'An easy weekend house near the coast with open living spaces and room for long group lunches.', host: 'Rhea',
  },
]

export const destinations = ['Goa', 'Manali', 'Jaipur', 'Alibaug', 'Coorg', 'Udaipur']
