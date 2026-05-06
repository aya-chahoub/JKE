export const categories = [
  {
    name: 'Dresses',
    image: 'https://i.pinimg.com/736x/a8/a7/3e/a8a73e505f6845c2e5d7f71bfbbee5f9.jpg',
  },
  {
    name: 'Jeans',
    image: 'https://i.pinimg.com/736x/b4/fe/c9/b4fec9fd6a4a7bb7690a29e419a267c7.jpg',
  },
  {
    name: 'Accessories',
    image: 'https://i.pinimg.com/736x/a2/17/6a/a2176a270897ddc123b070f260f1bb88.jpg',
  },
  {
    name: 'Sunglasses',
    image: 'https://i.pinimg.com/736x/93/8e/88/938e884f65d5a1462e8dcf422e43db04.jpg',
  },
]

export const products = [
  {
    id: 'p1',
    name: 'Silk Satin Slip Dress',
    category: 'Dresses',
    price: 198,
    badge: 'New',
    image: 'https://i.pinimg.com/736x/44/d5/70/44d570ede583a67cb006c163e0184e9e.jpg',
  },
  {
    id: 'p2',
    name: 'Luxe Linen Shirt Dress',
    category: 'Dresses',
    price: 168,
    badge: 'Sale',
    image: 'https://i.pinimg.com/736x/17/98/d5/1798d513c8c74ac0166358e6342710e3.jpg',
  },
  {
    id: 'p3',
    name: 'Structured Midi Dress',
    category: 'Dresses',
    price: 210,
    badge: 'Trending',
    image: 'https://i.pinimg.com/1200x/7d/d8/1d/7dd81d4d4bf806cad598b18a878e27cf.jpg',
  },
  {
    id: 'p4',
    name: 'High-Rise Straight Jeans',
    category: 'Jeans',
    price: 132,
    badge: 'New',
    image: 'https://i.pinimg.com/1200x/9a/f1/62/9af16297c3efc4bf18bbb3819fd9727f.jpg',
  },
  {
    id: 'p5',
    name: 'Black Leather Jeans',
    category: 'Jeans',
    price: 158,
    badge: 'Sale',
    image: 'https://imgpro.staticdj.com/d33766b2814e86563841c89239fa9793_720x.jpeg',
  },
  {
    id: 'p6',
    name: 'Relaxed Wide-Leg Denim',
    category: 'Jeans',
    price: 142,
    badge: 'Trending',
    image: 'https://i.pinimg.com/1200x/83/d9/1a/83d91abb8d273e6619d7dbc31693361f.jpg',
  },
  {
    id: 'p7',
    name: 'Structured Canvas Tote',
    category: 'Accessories',
    price: 125,
    badge: 'New',
    image: 'https://i.pinimg.com/1200x/bc/f1/2b/bcf12b8db4623315ca3cf6ea2354b8e6.jpg',
  },
  {
    id: 'p8',
    name: 'Gold Chain Necklace',
    category: 'Accessories',
    price: 95,
    badge: 'Sale',
    image: 'https://i.pinimg.com/1200x/ea/20/a2/ea20a22f791243f3d40ebee052a2e2d5.jpg',
  },
  {
    id: 'p9',
    name: 'Oversized Leather Belt',
    category: 'Accessories',
    price: 68,
    badge: 'Trending',
    image: 'https://i.pinimg.com/1200x/22/3b/fa/223bfa1580480bf14f53e6d16181ddbe.jpg',
  },
  {
    id: 'p10',
    name: 'Aviator Sunglasses',
    category: 'Sunglasses',
    price: 145,
    badge: 'New',
    image: 'https://i.pinimg.com/1200x/20/0c/20/200c209fad0f6ecdbb760e45b57cebd4.jpg',
  },
  {
    id: 'p11',
    name: 'Cat-Eye Frames',
    category: 'Sunglasses',
    price: 138,
    badge: 'Sale',
    image: 'https://img.fantaskycdn.com/7e6618e0f908deed12bd15c44570ec04_750x.jpeg',
  },
  {
    id: 'p12',
    name: 'Minimal Round Shades',
    category: 'Sunglasses',
    price: 152,
    badge: 'Trending',
    image: 'https://img.fantaskycdn.com/dbb1f714069616f3396fe6d5fc049621_750x.png',
  },
]

export const trendingProducts = products.filter((product) => product.badge === 'Trending')

export const reasons = [
  {
    title: 'Premium craftsmanship',
    description: 'Rustic tailoring, luxury fabrics, and modern finishes that elevate every look.',
    color: 'bg-[#E8CFC1]/20 text-[#E8CFC1]',
  },
  {
    title: 'Fast delivery',
    description: 'Express shipping with premium packaging for every order.',
    color: 'bg-[#D4AF37]/20 text-[#D4AF37]',
  },
  {
    title: 'Secure checkout',
    description: 'Safe, encrypted payments with trusted global gateways.',
    color: 'bg-[#A3B18A]/20 text-[#A3B18A]',
  },
  {
    title: 'Curated trends',
    description: 'Seasonal drops and accessories handpicked for a modern wardrobe.',
    color: 'bg-black/10 text-black',
  },
]

export const testimonials = [
  {
    id: 't1',
    name: 'Maya K.',
    quote: 'The colors, fit, and textures feel premium. I wear this brand for every event.',
  },
  {
    id: 't2',
    name: 'Emma R.',
    quote: 'The website feels like a luxury boutique, and the pieces arrived faster than expected.',
  },
  {
    id: 't3',
    name: 'Lucas T.',
    quote: 'Clean designs with personality — the perfect balance of fashion and elegance.',
  },
]
