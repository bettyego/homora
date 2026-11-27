import { img } from './images.js'

export const categories = [
  { slug: 'living-room', name: 'Living Room', image: img('1600210492486-724fe5c67fb0', 900), blurb: 'Sofas, armchairs & coffee tables' },
  { slug: 'bedroom', name: 'Bedroom', image: img('1615874959474-d609969a20ed', 900), blurb: 'Beds, bedside tables & wardrobes' },
  { slug: 'dining-room', name: 'Dining Room', image: img('1617806118233-18e1de247200', 900), blurb: 'Dining tables & chairs' },
  { slug: 'office', name: 'Office Furniture', image: img('1600494603989-9650cf6ddd3d', 900), blurb: 'Desks & ergonomic seating' },
  { slug: 'lighting', name: 'Lighting', image: img('1540932239986-30128078f3c5', 900), blurb: 'Floor lamps & pendants' },
  { slug: 'decor', name: 'Home Décor', image: img('1513161455079-7dc1de15ef3e', 900), blurb: 'Mirrors, rugs & vases' },
  { slug: 'outdoor', name: 'Outdoor Furniture', image: img('1532323544230-7191fd51bc1b', 900), blurb: 'Lounge chairs for terraces' },
  { slug: 'storage', name: 'Storage & Organization', image: img('1594620302200-9a762244a156', 900), blurb: 'Shelving & sideboards' },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
