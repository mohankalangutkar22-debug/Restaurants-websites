export interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  calories?: number;
  allergens: string[];
  category: 'breakfast' | 'lunch' | 'dinner' | 'seafood' | 'goan' | 'vegetarian' | 'vegan' | 'drinks' | 'desserts';
  isPopular?: boolean;
  isChefSpecial?: boolean;
  image: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  seating: 'forest-deck' | 'river-view' | 'garden-patio';
  specialRequests?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED';
  createdAt: string;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  images?: string[];
  date: string;
  isVerified: boolean;
  replyByOwner?: string;
  likes: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
}

export interface Attraction {
  id: string;
  title: string;
  description: string;
  distance: string;
  mapsUrl: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: 'ADMIN' | 'CUSTOMER';
  points: number;
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'PLATINUM';
}

export interface GiftCard {
  id: string;
  code: string;
  balance: number;
  recipientEmail: string;
  isActive: boolean;
}
