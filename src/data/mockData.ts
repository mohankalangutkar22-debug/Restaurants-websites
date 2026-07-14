import type { MenuItem, Review, BlogPost, Attraction } from '../types';

export interface FAQItem {
  question: string;
  answer: string;
}

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  // Seafood
  {
    id: 'sf-1',
    title: 'River-Catch Tiger Prawns Balchão',
    description: 'Fresh giant prawns sourced from Terekhol River, cooked in a spicy, tangy red chili and coconut vinegar paste. A Goan classic.',
    price: 680,
    calories: 320,
    allergens: ['Shellfish', 'Vinegar'],
    category: 'seafood',
    isPopular: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1559742811-822873691df8?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'sf-2',
    title: 'Woodfired Tandoori Crab',
    description: 'Mud crab caught locally, marinated in triple-crushed coriander, green chilies, and toddy vinegar, roasted in our clay oven.',
    price: 1200,
    calories: 450,
    allergens: ['Shellfish', 'Dairy'],
    category: 'seafood',
    isPopular: false,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=80'
  },
  // Goan Cuisine
  {
    id: 'goa-1',
    title: 'Traditional Pomfret Recheado',
    description: 'Whole silver pomfret stuffed with a fiery, tangy Goan spice paste made of red chilies, garlic, and vinegar, pan-fried to perfection.',
    price: 750,
    calories: 380,
    allergens: ['Fish'],
    category: 'goan',
    isPopular: true,
    isChefSpecial: false,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'goa-2',
    title: 'Slow-Cooked Organic Pork Vindaloo',
    description: 'Farm-sourced pork shoulder marinated overnight with Kashmiri chilies, cinnamon, and toddy vinegar, slow-braised for 6 hours.',
    price: 580,
    calories: 590,
    allergens: ['Vinegar'],
    category: 'goan',
    isPopular: false,
    isChefSpecial: false,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80'
  },
  // Vegetarian
  {
    id: 'veg-1',
    title: 'Woodfired Wild Mushroom Xacuti',
    description: 'Goan jungle mushrooms simmered in a rich, roasted coconut gravy flavored with 18 hand-ground spices.',
    price: 460,
    calories: 280,
    allergens: ['Coconut'],
    category: 'vegetarian',
    isPopular: true,
    isChefSpecial: false,
    image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&auto=format&fit=crop&q=80'
  },
  // Vegan
  {
    id: 'vgn-1',
    title: 'Querim Cashew & Beetroot Croquettes',
    description: 'Crispy local cashew and roasted beetroot patties infused with ginger and green chilies, served with mint-tamarind chutney.',
    price: 390,
    calories: 220,
    allergens: ['Nuts'],
    category: 'vegan',
    isPopular: false,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=800&auto=format&fit=crop&q=80'
  },
  // Breakfast
  {
    id: 'bf-1',
    title: 'Sannas & Goan Veg Caldin',
    description: 'Steamed toddy-fermented rice cakes served with a mild, aromatic coconut milk and turmeric vegetable curry.',
    price: 320,
    calories: 290,
    allergens: ['Coconut'],
    category: 'breakfast',
    isPopular: false,
    isChefSpecial: false,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=80'
  },
  // Lunch / Dinner Special
  {
    id: 'din-1',
    title: 'Canopy Seafood Thali',
    description: 'Authentic Goan lunchtime thali featuring fish curry, rava-fried prawns, clams tisryo, kismur, local unpolished rice, and sol kadi.',
    price: 850,
    calories: 780,
    allergens: ['Fish', 'Shellfish', 'Coconut'],
    category: 'lunch',
    isPopular: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80'
  },
  // Desserts
  {
    id: 'des-1',
    title: 'Woodfired Bebinca with Vanilla Pod Gelato',
    description: 'Traditional 7-layered Goan coconut cake sweetened with palm jaggery, baked fresh daily, served warm with vanilla pod gelato.',
    price: 380,
    calories: 420,
    allergens: ['Dairy', 'Gluten', 'Egg'],
    category: 'desserts',
    isPopular: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop&q=80'
  },
  // Drinks / Cocktails
  {
    id: 'drk-1',
    title: 'Terekhol Sunset Feni Sour',
    description: 'Premium local cashew feni shaken with fresh lime juice, egg white, organic bitters, and a splash of wild berry syrup.',
    price: 450,
    allergens: ['Egg'],
    category: 'drinks',
    isPopular: true,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'drk-2',
    title: 'Casuarina Pine Mojito',
    description: 'Refreshing white rum, fresh mint, local pine-needle infused syrup, club soda, and fresh hand-squeezed lime.',
    price: 420,
    allergens: [],
    category: 'drinks',
    isPopular: false,
    isChefSpecial: false,
    image: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800&auto=format&fit=crop&q=80'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Ayesha Sen',
    rating: 5,
    comment: 'The location near the Terekhol river is serene. The tiger prawns were incredible, and the Bebinca was warm and outstanding. Best Goan outdoor bistro experience!',
    date: '2026-07-01',
    isVerified: true,
    replyByOwner: 'Thank you Ayesha! We pride ourselves on fetching our river prawns fresh every morning. Hope to see you back on the Forest Deck soon.',
    likes: 12
  },
  {
    id: 'rev-2',
    userName: 'Robert Jenkins',
    rating: 5,
    comment: 'Spectacular canopy setup. Tandoori crab was fresh, spicy, and full of flavor. The Casuarina pine-needle mojito is a must-try. Premium but very relaxed vibe.',
    date: '2026-06-25',
    isVerified: true,
    likes: 8
  },
  {
    id: 'rev-3',
    userName: 'Vikram Sawant',
    rating: 4,
    comment: 'Local spices are fantastic. The Wild Mushroom Xacuti was extremely rich. Highly recommend sitting in the Garden Patio around sunset.',
    date: '2026-06-18',
    isVerified: false,
    replyByOwner: 'Glad you loved the Xacuti, Vikram! Yes, the golden hour at our Garden Patio is truly magical.',
    likes: 4
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'Where exactly are you located?',
    answer: 'We are situated in Querim (Keri), North Goa, just 300 meters from the Terekhol River ferry point. We offer a lush, shaded garden-canopy seating experience slightly inland, sheltered from the seaside winds.'
  },
  {
    question: 'Do you offer sea views or beach seating?',
    answer: 'No, we are NOT a beach shack. We are a premium outdoor garden and riverside deck bistro. Our spaces are sheltered by mango trees and Casuarina pines, offering a tranquil, wind-free garden and river-canopy dining environment.'
  },
  {
    question: 'What is your parking availability?',
    answer: 'We have a dedicated, secured private parking lot adjacent to the restaurant that accommodates up to 25 cars and ample two-wheelers. Parking is complimentary for guests.'
  },
  {
    question: 'Do you serve alcohol?',
    answer: 'Yes! We have a licensed craft bar showcasing local Goan spirits, including premium Cashew and Coconut Fenis, signature cocktails, and craft beers, as well as a curated selection of wines.'
  },
  {
    question: 'What are your operational timings?',
    answer: 'We are open daily. Breakfast: 8:00 AM – 11:30 AM | Lunch: 12:30 PM – 4:00 PM | Dinner: 7:00 PM – 11:00 PM. Sunset cocktails and drinks are served continuously from 4:00 PM to 7:00 PM.'
  },
  {
    question: 'Are pets allowed?',
    answer: 'Yes, we are a pet-friendly outdoor restaurant! We ask that pets remain on a leash in the Garden Patio for the comfort of all dining guests.'
  },
  {
    question: 'Do we need a reservation?',
    answer: 'While we welcome walk-ins, reservations are highly recommended, especially for the River View tables and during peak sunset hours. You can book directly through our online reservation form or via WhatsApp.'
  }
];

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'att-1',
    title: 'Tiracol Fort (Fortress of St. John the Baptist)',
    description: 'A historic 16th-century Portuguese fortress located across the river mouth, offering sweeping panoramic views of the Arabian Sea. Now housing a heritage hotel and church.',
    distance: '1.2 km (via Ferry crossing)',
    mapsUrl: 'https://maps.google.com/?q=Fort+Tiracol',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'att-2',
    title: 'Terekhol River Ferry Crossing',
    description: 'The scenic local ferry that connects Querim to Tiracol. A delightful 5-minute boat ride displaying Goan river life and fishing boats.',
    distance: '300m walking distance',
    mapsUrl: 'https://maps.google.com/?q=Querim+Ferry+Terminal',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&auto=format&fit=crop&q=80'
  },
  {
    id: 'att-3',
    title: 'Querim Pine Forest Walkways',
    description: 'A peaceful walking path amidst hundreds of Casuarina (pine) trees that frame the northern coast, ideal for spotting local birds and seeing Goan sunset viewpoints.',
    distance: '600m walking distance',
    mapsUrl: 'https://maps.google.com/?q=Querim+Goa',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'bp-1',
    title: 'The Art of Sourcing Feni: Exploring Goa’s Liquid Gold',
    excerpt: 'Discover how Cashew Feni is distilled using ancient pots and local cashew fruits, and how we craft our signature Cocktails near the Terekhol River.',
    content: 'Cashew Feni has a Geographical Indication (GI) tag in Goa and represents centuries of distilling heritage. At The Canopy Deck, we source our Feni from family-run artisanal distilleries in Querim and Arambol, ensuring that the triple-distilled spirit maintains its distinct aromatic profile. Our mixologist shakes this liquid gold with wild ginger and honey to create the Terekhol Sunset Sour...',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=80',
    date: 'July 5, 2026',
    readTime: '4 min read',
    author: 'Chef Rohan D’Souza',
    category: 'Mixology & Spirits'
  },
  {
    id: 'bp-2',
    title: 'River-Catch vs. Sea-Catch: Why Freshness Dictates Our Menu',
    excerpt: 'Chef Rohan explains why the brackish estuary of the Terekhol River yields unique flavors in crab, oysters, and river prawns.',
    content: 'The brackish water of the Terekhol estuary is a rich breeding ground for shellfish and tiger prawns. Because the river water mixes with the high salinity of the Arabian Sea, the fish caught here has a sweeter, more tender meat compared to deep-sea catches. Every morning, local fishermen dock near the Querim Ferry terminal, handing over fresh mud crabs and prawns directly to our kitchen...',
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    date: 'June 28, 2026',
    readTime: '6 min read',
    author: 'Chef Rohan D’Souza',
    category: 'Local Ingredients'
  },
  {
    id: 'bp-3',
    title: 'Dining Under the Stars: Our Zero-Waste Garden Philosophy',
    excerpt: 'How we compost kitchen waste, recycle greywater for our mango trees, and became one of Goa\'s first certified eco-dining establishments.',
    content: 'At The Canopy Deck, sustainability is not a trend — it is woven into the DNA of everything we do. Our zero-waste kitchen program began in 2021 when we started composting all organic waste from the kitchen and repurposing greywater to irrigate our garden trees. The results have been extraordinary: our mango and jackfruit trees now produce twice the yield they did before, and we have eliminated single-use plastics entirely from our operations. Guests can now enjoy their meals knowing that the coconut shell cup holding their toddy was grown in our very garden...',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
    date: 'June 15, 2026',
    readTime: '5 min read',
    author: 'Meera Nair (Eco Manager)',
    category: 'Sustainability'
  }
];
