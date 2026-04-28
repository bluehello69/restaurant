// Single source of truth for restaurant info pulled from the
// Google Business listing. Keep edits here.

export const restaurant = {
  name: 'Holy Belly',
  nameBengali: 'হলি বেলি',
  tagline: 'Spice. Soul. Sizzle.',
  shortDescription:
    'A celebrated family & Chinese restaurant in Kamalgazi — where crispy fish, garlic flavours and biryani are served with soul.',
  rating: 4.6,
  reviewCount: 442,
  priceRange: '₹200–400 per person',
  cuisine: ['Indo-Chinese', 'Indian', 'Biryani', 'Continental'],
  hours: {
    summary: 'Open daily · 11:00 AM – 11:00 PM',
    daily: [
      { day: 'Monday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Tuesday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Wednesday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Thursday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Friday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Saturday', hours: '11:00 AM – 11:00 PM' },
      { day: 'Sunday', hours: '11:00 AM – 11:00 PM' },
    ],
  },
  contact: {
    phone: '+91 80175 50440',
    phoneRaw: '+918017550440',
    email: 'hello@holybelly.in',
  },
  address: {
    line1: 'Sonarpur Station Road, More',
    line2: 'Near Sister Nivedita High School',
    locality: 'Kamalgazi, Narendrapur',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700103',
    plusCode: 'C9WV+RF Kolkata, West Bengal',
  },
  // Google Maps embed for the actual listing — no API key required
  mapEmbedUrl:
    'https://www.google.com/maps?q=Holy+Belly+Restaurant+Kamalgazi+Narendrapur+Kolkata&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Holy+Belly+Restaurant+Kamalgazi+Narendrapur+Kolkata',
  reservationUrl: 'https://www.swiggy.com/',
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    swiggy: 'https://www.swiggy.com/',
  },
  features: [
    'Dine-in',
    'Drive-through',
    'No-contact delivery',
    'Family friendly',
    'LGBTQ+ friendly',
    'Reservations',
  ],
};

export const story = {
  eyebrow: 'Our Story',
  title: 'Cooked with soul. Served with love.',
  bengaliLine: 'হলি বেলি — যেখানে স্বাদ মেলে আত্মার সাথে',
  paragraphs: [
    "Holy Belly began as a neighbourhood kitchen in Kamalgazi with a simple promise — restaurant-style taste, the warmth of home. Over the years, that promise has grown into a destination loved across South Kolkata.",
    'Our chefs balance crisp, smoky Indo-Chinese classics with deeply spiced Indian plates and a biryani slow-cooked the long way. Garlic, ginger, fresh herbs and the open flame of the wok do the rest.',
    'Whether you arrive for a quiet dinner, a family celebration, or a quick drive-through bite — every plate that leaves our kitchen is built to be the highlight of your week.',
  ],
  stats: [
    { value: '4.6★', label: '442 Google reviews' },
    { value: '15+', label: 'Signature dishes' },
    { value: '12hr', label: 'Open every day' },
    { value: '#1', label: 'Chinese in Kamalgazi' },
  ],
};

export const menu = [
  {
    id: 'garlic-pepper-fish',
    name: 'Garlic Pepper Fish',
    tag: "Owner's pick",
    price: '₹320',
    description:
      'Crispy fish tossed with cracked pepper, garlic and a kiss of fire from the wok. The dish that put us on the map.',
    image:
      'https://images.unsplash.com/photo-1535400255456-6c4953430cb1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'hot-garlic-chicken',
    name: 'Hot Garlic Chicken',
    tag: 'Guest favourite',
    price: '₹290',
    description:
      'Hand-cut chicken seared in a roaring chilli-garlic glaze. Bright, fiery, unforgettable.',
    image:
      'https://images.unsplash.com/photo-1606756790138-261d2b21cd75?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'chicken-biryani',
    name: 'Holy Belly Biryani',
    tag: 'Most ordered',
    price: '₹260',
    description:
      'Aged basmati, slow-dum tender chicken, saffron, and our house spice blend served with raita and salan.',
    image:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'chicken-tikka',
    name: 'Chicken Tikka',
    tag: 'Tandoor',
    price: '₹280',
    description:
      'Yogurt and spice marinated chicken, charred over coal until smoke and char find balance.',
    image:
      'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'mutton-afghani',
    name: 'Mutton Afghani Masala',
    tag: 'House special',
    price: '₹390',
    description:
      'Slow-braised mutton in a creamy almond and cashew gravy, finished with fresh cream and warm spice.',
    image:
      'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'mixed-chowmein',
    name: 'Mixed Hakka Chow Mein',
    tag: 'Wok',
    price: '₹220',
    description:
      'Hand-pulled noodles tossed at high heat with chicken, prawns, egg, and a smoky soy reduction.',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'chicken-reshmi-kebab',
    name: 'Chicken Reshmi Kebab',
    tag: 'Tandoor',
    price: '₹260',
    description:
      'Silken, cream-marinated chicken kebabs grilled until they melt at the touch of a fork.',
    image:
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'momo',
    name: 'Steamed Chicken Momo',
    tag: 'Street style',
    price: '₹140',
    description:
      'Pleated dumplings filled with hand-minced chicken, ginger and scallion. Served with our house chilli oil.',
    image:
      'https://images.unsplash.com/photo-1626776877881-2d3c0a7c4a2c?auto=format&fit=crop&w=1200&q=80',
  },
];

export const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
    alt: 'Warm restaurant interior with low lighting',
    span: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80',
    alt: 'Sizzling Indo-Chinese dish in the wok',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1600&q=80',
    alt: 'A plated signature dish',
  },
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1600&q=80',
    alt: 'A cosy table setting',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1600&q=80',
    alt: 'Chef finishing a plate',
    span: 'tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1600&q=80',
    alt: 'Slice of pizza on rustic plate',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80',
    alt: 'Plated meal with garnish',
    span: 'wide',
  },
  {
    src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1600&q=80',
    alt: 'Pouring sauce on dish',
  },
];

// Real customer reviews from the Google listing
export const testimonials = [
  {
    name: 'Abhishek Das',
    role: 'Google review · 3 months ago',
    rating: 5,
    quote:
      'Easily the highlight of our week. From the moment we walked in, the vibe was welcoming and the energy was fantastic. The food is clearly made with a lot of soul and high-quality ingredients.',
  },
  {
    name: 'Neel Gangopadhyay',
    role: 'Local Guide · 6 months ago',
    rating: 5,
    quote:
      'Fantastic from start to finish. If you’re looking for delicious, flavor-packed Indian-Chinese fare, this is the place to be. Every dish we ordered was truly excellent.',
  },
  {
    name: 'Nikhil Bhadiar',
    role: 'Google review · 2 months ago',
    rating: 5,
    quote:
      'Really love the food — specially the chicken tikka and mutton afghani masala. Love it. The food, service, and ambience are all top notch.',
  },
  {
    name: 'A Holy Belly guest',
    role: 'Customer update · 2 weeks ago',
    rating: 5,
    quote: 'Best Chinese restaurant in Kamalgazi. Tasty dishes and the mocktails are awesome.',
  },
];
