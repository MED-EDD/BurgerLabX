import type { Product } from '../types/Product'

export const products: Product[] = [
  {
    id: 'p-neo-classic',
    name: 'Neo Classic',
    description:
      'A premium classic burger with a modern edge. Balanced, juicy, and clean.',
    ingredients: ['Brioche bun', 'Beef patty', 'Cheddar', 'Lab sauce', 'Pickles'],
    price: 8.9,
    image: '/images/samples/burger-custom.svg',
    category: 'burger',
  },
  {
    id: 'p-green-protocol',
    name: 'Green Protocol',
    description:
      'Fresh and bright. A lighter build that still feels like a real burger.',
    ingredients: ['Potato bun', 'Chicken patty', 'Swiss', 'Herb mayo', 'Lettuce'],
    price: 9.4,
    image: '/images/samples/burger-custom.svg',
    category: 'burger',
  },
  {
    id: 'p-red-warning',
    name: 'Red Warning',
    description: 'Spicy, smoky, and bold. Handle with care.',
    ingredients: ['Sesame bun', 'Beef patty', 'Pepper jack', 'Chipotle', 'Jalapeño'],
    price: 9.7,
    image: '/images/samples/burger-custom.svg',
    category: 'burger',
  },
  {
    id: 'p-lab-fries',
    name: 'Lab Fries',
    description: 'Crispy fries with a light seasoning. Classic side.',
    ingredients: ['Potato', 'Sea salt'],
    price: 3.2,
    image: '/images/samples/side-fries.svg',
    category: 'side',
  },
  {
    id: 'p-ionic-soda',
    name: 'Ionic Soda',
    description: 'Chilled citrus soda. Clean, fizzy, refreshing.',
    ingredients: ['Sparkling water', 'Citrus'],
    price: 2.4,
    image: '/images/samples/drink-soda.svg',
    category: 'drink',
  },
]
