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
  images: string[]
}

const pexels = (id: string, width = 2000) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

export const stays: Stay[] = [
  {
    id: 'casa-miragem',
    name: 'Casa Miragem',
    location: 'Assagao, Goa',
    region: 'Goa',
    kind: 'Villa',
    price: 12800,
    rating: 4.92,
    reviews: 87,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description: 'A quiet two-bedroom villa surrounded by palms and old Goan lanes. Built for long breakfasts, pool afternoons and slow evenings under the garden lights.',
    host: 'Arjun',
    images: [pexels('35808145'), pexels('28915352'), pexels('5563472'), pexels('4497544')],
  },
  {
    id: 'glass-house',
    name: 'The Glass House',
    location: 'Manali, Himachal Pradesh',
    region: 'Manali',
    kind: 'Cabin',
    price: 18400,
    rating: 4.98,
    reviews: 52,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description: 'A glass-fronted mountain cabin with forest views, generous daylight and a warm interior designed for crisp mornings.',
    host: 'Meera',
    images: [pexels('35072710'), pexels('11403951'), pexels('27582055'), pexels('6933167')],
  },
  {
    id: 'haveli-no-7',
    name: 'Haveli No. 7',
    location: 'Jaipur, Rajasthan',
    region: 'Jaipur',
    kind: 'Heritage',
    price: 9600,
    rating: 4.89,
    reviews: 34,
    guests: 3,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description: 'An intimate heritage home with courtyards, old stonework and a calm rhythm just beyond Jaipur’s busy streets.',
    host: 'Kabir',
    images: [pexels('36562003'), pexels('34669530'), pexels('36818394'), pexels('36470509')],
  },
  {
    id: 'fern-house',
    name: 'The Fern House',
    location: 'Coorg, Karnataka',
    region: 'Coorg',
    kind: 'House',
    price: 11200,
    rating: 4.91,
    reviews: 44,
    guests: 4,
    bedrooms: 2,
    beds: 2,
    baths: 2,
    description: 'A forest-edge stay with filtered light, green views and an easy connection to coffee country.',
    host: 'Nisha',
    images: [pexels('17675658'), pexels('33073079'), pexels('34973453'), pexels('28969936')],
  },
  {
    id: 'coast-house',
    name: 'The Coast House',
    location: 'Alibaug, Maharashtra',
    region: 'Alibaug',
    kind: 'Villa',
    price: 14500,
    rating: 4.88,
    reviews: 29,
    guests: 6,
    bedrooms: 3,
    beds: 3,
    baths: 3,
    description: 'An easy weekend house near the coast with open living spaces and room for long group lunches.',
    host: 'Rhea',
    images: [pexels('36484516'), pexels('8134746'), pexels('30441277'), pexels('27195984')],
  },
]

export const destinations = [
  { name: 'Goa', subtitle: 'Beach houses', image: pexels('23630487') },
  { name: 'Manali', subtitle: 'Mountain cabins', image: pexels('34973453') },
  { name: 'Jaipur', subtitle: 'Heritage stays', image: pexels('36562003') },
  { name: 'Alibaug', subtitle: 'Weekend escapes', image: pexels('36484516') },
  { name: 'Coorg', subtitle: 'Forest retreats', image: pexels('17675658') },
  { name: 'Udaipur', subtitle: 'Lakeside stays', image: pexels('35870476') },
]

export const services = [
  { id: 'private-chef', name: 'Private chef', subtitle: 'A supper worth staying in', price: '₹6,500 / experience', image: pexels('37708443') },
  { id: 'wellness', name: 'Wellness', subtitle: 'A slower kind of morning', price: '₹2,800 / session', image: pexels('27925507') },
  { id: 'photography', name: 'Stay photography', subtitle: 'Keep the memory', price: '₹7,500 / shoot', image: pexels('36484516') },
  { id: 'transfer', name: 'Airport transfer', subtitle: 'Arrive without thinking', price: '₹1,800 / ride', image: pexels('36676183') },
  { id: 'housekeeping', name: 'Housekeeping', subtitle: 'Reset the villa', price: '₹1,200 / visit', image: pexels('9462743') },
  { id: 'experiences', name: 'Experiences', subtitle: 'See the place differently', price: '₹4,500 / group', image: pexels('10898929') },
]
