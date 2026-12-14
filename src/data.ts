export type MenuItem = {
  name: string
  description: string
  price: string
  note?: string
}

export const sweetCrepes: MenuItem[] = [
  {
    name: 'Nutella Dream',
    description: 'Warm Nutella, powdered sugar, and a swirl of whipped cream.',
    price: '$8.50',
  },
  {
    name: 'Berry Fold',
    description: 'Seasonal berries, vanilla cream, and honey drizzle.',
    price: '$9.25',
  },
  {
    name: 'Banana Caramel',
    description: 'Caramelized banana, salted caramel, and toasted pecans.',
    price: '$9.00',
  },
  {
    name: 'Lemon Sugar',
    description: 'Fresh lemon zest, butter, and sparkling sugar — a classic.',
    price: '$7.50',
  },
  {
    name: 'Cinnamon Apple',
    description: 'Slow-stewed apples, cinnamon, and crème fraîche.',
    price: '$8.75',
  },
]

export const savoryCrepes: MenuItem[] = [
  {
    name: 'Ham & Gruyère',
    description: 'Black Forest ham, melted Gruyère, and Dijon cream.',
    price: '$11.50',
  },
  {
    name: 'Spinach Florentine',
    description: 'Sautéed spinach, soft egg, and garlic herb cheese.',
    price: '$10.75',
  },
  {
    name: 'Smoked Salmon',
    description: 'Cold-smoked salmon, dill crème, capers, and red onion.',
    price: '$13.00',
  },
  {
    name: 'Mushroom Thyme',
    description: 'Wild mushrooms, thyme butter, and aged Parmesan.',
    price: '$11.25',
  },
  {
    name: 'Caprese Fold',
    description: 'Fresh mozzarella, ripe tomato, basil, and balsamic glaze.',
    price: '$10.50',
  },
]

export const aboutImage = {
  src: '/images/about.jpg',
  alt: 'Hands preparing batter in a kitchen (placeholder)',
}

export const galleryImages = [
  {
    src: '/images/g1.jpg',
    alt: 'Stacked breakfast crepes with berries and caramel (placeholder)',
  },
  {
    src: '/images/g2.jpg',
    alt: 'Chocolate mille-crepe cake on a stand (placeholder)',
  },
  {
    src: '/images/g3.jpg',
    alt: 'Fresh berry bowl suggesting sweet toppings (placeholder)',
  },
  {
    src: '/images/g4.jpg',
    alt: 'Chocolate dessert with berry glaze (placeholder)',
  },
  {
    src: '/images/g5.jpg',
    alt: 'Fresh savory ingredients for savory crepes (placeholder)',
  },
  {
    src: '/images/g6.jpg',
    alt: 'Decorating a chocolate cake with raspberries (placeholder)',
  },
]

export const hours = [
  { day: 'Monday – Thursday', time: '8:00 AM – 8:00 PM' },
  { day: 'Friday – Saturday', time: '8:00 AM – 10:00 PM' },
  { day: 'Sunday', time: '9:00 AM – 6:00 PM' },
]

export const PLACEHOLDERS = [
  'Shop address, phone, and email',
  'Real hours of operation',
  'Actual menu items and prices',
  'Brand photography (hero, gallery, about)',
  'Logo / favicon artwork',
  'Online ordering or third-party delivery links',
  'Social media profile URLs',
] as const
