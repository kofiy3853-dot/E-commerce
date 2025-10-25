export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  isAdmin: boolean;
  isSuspended?: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  condition: 'New' | 'Used - Like New' | 'Used - Good' | 'Used - Fair';
  quantity: number;
  seller: User;
  rating: number;
  reviewCount: number;
  isSuspended?: boolean;
}

export interface CartItem extends Product {
  cartQuantity: number;
}

export interface Comment {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatarUrl: string;
  text: string;
  timestamp: number;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  messages: Message[];
}

export interface Order {
    id: string;
    userId: string;
    userName: string;
    date: string;
    total: number;
    status: 'Processing' | 'Shipped' | 'Delivered';
    items: CartItem[];
    trackingNumber: string;
    trackingUrl: string;
}