export interface Flavour {
  id: string
  name: string
  tagline: string
  accentColor: string
  image: string
}

export const flavours: Flavour[] = [
  {
    id: 'chilli-garlic',
    name: 'Chilli Garlic',
    tagline: 'Fiery chilli meets fragrant roasted garlic',
    accentColor: '#C0392B',
    image: '/flavours/chilli-garlic.png',
  },
  {
    id: 'thai-chilli',
    name: 'Thai Chilli',
    tagline: 'Tangy, sweet & spicy Bangkok-inspired heat',
    accentColor: '#E67E22',
    image: '/flavours/thai-chilli.png',
  },
  {
    id: 'napa-kimchi',
    name: 'Napa Kimchi',
    tagline: 'Authentic Korean umami in every bite',
    accentColor: '#922B21',
    image: '/flavours/napa-kimchi.png',
  },
  {
    id: 'peri-peri',
    name: 'Peri Peri',
    tagline: 'Smoky African heat with citrus & herbs',
    accentColor: '#D35400',
    image: '/flavours/peri-peri.png',
  },
  {
    id: 'himalayan-salt-pepper',
    name: 'Himalayan Salt & Pepper',
    tagline: 'Ancient pink salt & freshly cracked pepper',
    accentColor: '#8B1A1A',
    image: '/flavours/himalayan-salt-pepper.png',
  },
]
