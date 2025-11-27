import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Moon Jar No. 04',
    price: 350,
    category: 'Vase',
    image: 'https://picsum.photos/seed/moonjar1/800/1000',
    description: 'A contemporary interpretation of the traditional Korean Moon Jar. Pure white porcelain with subtle imperfections that celebrate the hand of the maker.',
    details: ['Height: 32cm', 'Material: White Porcelain', 'Glaze: Matte Clear', 'Origin: Seoul, KR']
  },
  {
    id: '2',
    name: 'Earth Bowl Set',
    price: 120,
    category: 'Dining',
    image: 'https://picsum.photos/seed/bowlset2/800/1000',
    description: 'A set of nesting bowls featuring raw, unglazed exteriors and deep moss-green glazed interiors. Perfect for daily rituals.',
    details: ['Set of 3', 'Material: Stoneware', 'Dishwasher Safe', 'Origin: Gyeongju, KR']
  },
  {
    id: '3',
    name: 'Sabi Tea Cup',
    price: 45,
    category: 'Tea',
    image: 'https://picsum.photos/seed/teacup3/800/1000',
    description: 'Embracing wabi-sabi aesthetics, this tea cup features an organic rim and a textured surface that feels grounding in the hand.',
    details: ['Volume: 180ml', 'Material: Coarse Clay', 'Wood-fired', 'Origin: Icheon, KR']
  },
  {
    id: '4',
    name: 'Black Clay Vase',
    price: 280,
    category: 'Vase',
    image: 'https://picsum.photos/seed/vase4/800/1000',
    description: 'Sculptural vase made from iron-rich black clay. The geometric handles provide a modern contrast to the organic body.',
    details: ['Height: 28cm', 'Material: Black Mountain Clay', 'Technique: Coil built', 'Origin: Seoul, KR']
  },
  {
    id: '5',
    name: 'Morning Platter',
    price: 85,
    category: 'Dining',
    image: 'https://picsum.photos/seed/platter5/800/1000',
    description: 'A large, flat serving platter with a specked glaze finish. Designed to frame your culinary creations like a canvas.',
    details: ['Diameter: 30cm', 'Material: Speckled Stoneware', 'Microwave Safe', 'Origin: Busan, KR']
  },
  {
    id: '6',
    name: 'Incense Holder',
    price: 35,
    category: 'Objects',
    image: 'https://picsum.photos/seed/incense6/800/1000',
    description: 'Minimalist incense holder that catches ash in a gentle curve. A small object to bring peace to your space.',
    details: ['Width: 10cm', 'Material: Porcelain', 'Glaze: Glossy White', 'Origin: Seoul, KR']
  },
];

export const COUNTRIES = [
  "South Korea", "United States", "Japan", "United Kingdom", "France", "Germany", "Canada", "Australia"
];