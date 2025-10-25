import { User, Product, Comment, Order, Conversation } from './types';

// USERS
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alice', email: 'alice@marketai.com', avatarUrl: 'https://i.pravatar.cc/150?u=alice', isAdmin: true },
  { id: 'u2', name: 'Bob', email: 'bob@marketai.com', avatarUrl: 'https://i.pravatar.cc/150?u=bob', isAdmin: false },
  { id: 'u3', name: 'Charlie', email: 'charlie@marketai.com', avatarUrl: 'https://i.pravatar.cc/150?u=charlie', isAdmin: false },
  { id: 'u4', name: 'Diana', email: 'diana@marketai.com', avatarUrl: 'https://i.pravatar.cc/150?u=diana', isAdmin: false, isSuspended: true },
];

// PRODUCTS
export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Vintage Leather Jacket',
    description: 'A stylish and durable vintage leather jacket, perfect for all seasons. Well-preserved with a classic look that never goes out of style. Comfortable fit and high-quality leather.',
    price: 150.00,
    category: 'Apparel - Outerwear',
    imageUrl: 'https://picsum.photos/seed/p1/600/600',
    condition: 'Used - Good',
    quantity: 1,
    seller: MOCK_USERS[1],
    rating: 4.5,
    reviewCount: 25,
  },
  {
    id: 'p2',
    name: 'Handmade Ceramic Mug',
    description: 'A unique, handmade ceramic mug with a beautiful glaze finish. Each mug is one-of-a-kind. Microwave and dishwasher safe. Perfect for your morning coffee or tea.',
    price: 25.50,
    category: 'Home Goods - Kitchenware',
    imageUrl: 'https://picsum.photos/seed/p2/600/600',
    condition: 'New',
    quantity: 15,
    seller: MOCK_USERS[2],
    rating: 4.8,
    reviewCount: 42,
  },
  {
    id: 'p3',
    name: 'Retro Gaming Console',
    description: 'Relive the classics with this retro gaming console. Comes with two controllers and 100 built-in games. In excellent working condition with minor cosmetic wear.',
    price: 80.00,
    category: 'Electronics - Gaming',
    imageUrl: 'https://picsum.photos/seed/p3/600/600',
    condition: 'Used - Like New',
    quantity: 2,
    seller: MOCK_USERS[1],
    rating: 4.2,
    reviewCount: 15,
    isSuspended: true,
  },
  {
    id: 'p4',
    name: 'Modern Wall Art',
    description: 'A beautiful piece of abstract modern wall art to brighten up any room. High-quality canvas print stretched over a wooden frame. Ready to hang.',
    price: 120.00,
    category: 'Art - Paintings',
    imageUrl: 'https://picsum.photos/seed/p4/600/600',
    condition: 'New',
    quantity: 5,
    seller: MOCK_USERS[2],
    rating: 4.9,
    reviewCount: 18,
  },
  {
    id: 'p5',
    name: 'Acoustic Guitar',
    description: 'A full-sized acoustic guitar with a rich, warm tone. Ideal for beginners and intermediate players. Includes a soft case and a set of new strings.',
    price: 200.00,
    category: 'Musical Instruments - Guitars',
    imageUrl: 'https://picsum.photos/seed/p5/600/600',
    condition: 'Used - Good',
    quantity: 1,
    seller: MOCK_USERS[0],
    rating: 4.6,
    reviewCount: 30,
  },
  {
    id: 'p6',
    name: 'Smartphone Pro X',
    description: 'Latest generation smartphone with a stunning OLED display and pro-grade camera system. Unlocked for all carriers.',
    price: 999.00,
    category: 'Electronics - Phones',
    imageUrl: 'https://picsum.photos/seed/p6/600/600',
    condition: 'New',
    quantity: 10,
    seller: MOCK_USERS[0],
    rating: 4.9,
    reviewCount: 55,
  },
  {
    id: 'p7',
    name: 'Graphic T-Shirt',
    description: 'Comfortable and stylish graphic t-shirt made from 100% organic cotton. Features a unique, screen-printed design.',
    price: 35.00,
    category: 'Apparel - Tops',
    imageUrl: 'https://picsum.photos/seed/p7/600/600',
    condition: 'New',
    quantity: 50,
    seller: MOCK_USERS[2],
    rating: 4.7,
    reviewCount: 22,
  }
];

// COMMENTS
export const MOCK_COMMENTS: Comment[] = [
    {
        id: 'c1',
        productId: 'p1',
        userId: 'u3',
        userName: MOCK_USERS[2].name,
        userAvatarUrl: MOCK_USERS[2].avatarUrl,
        text: "This jacket is even better in person! Great quality.",
        timestamp: Date.now() - 86400000 * 2, // 2 days ago
    },
    {
        id: 'c2',
        productId: 'p1',
        userId: 'u2',
        userName: MOCK_USERS[1].name,
        userAvatarUrl: MOCK_USERS[1].avatarUrl,
        text: "Love it! Fits perfectly.",
        timestamp: Date.now() - 3600000, // 1 hour ago
    }
];

// ORDERS
export const MOCK_ORDERS: Order[] = [
    {
        id: 'o1',
        userId: 'u2',
        userName: MOCK_USERS[1].name,
        date: '2023-10-15',
        total: 175.50,
        status: 'Delivered',
        items: [
            {...MOCK_PRODUCTS[0], cartQuantity: 1},
            {...MOCK_PRODUCTS[1], cartQuantity: 1}
        ],
        trackingNumber: '1Z999AA10123456789',
        trackingUrl: '#',
    },
    {
        id: 'o2',
        userId: 'u3',
        userName: MOCK_USERS[2].name,
        date: '2023-11-01',
        total: 120.00,
        status: 'Shipped',
        items: [
            {...MOCK_PRODUCTS[3], cartQuantity: 1}
        ],
        trackingNumber: '1Z999AA101987654321',
        trackingUrl: '#',
    }
];

// CONVERSATIONS
export const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: 'conv1',
        participantIds: ['u1', 'u2'],
        messages: [
            { id: 'm1', senderId: 'u1', text: 'Hi Bob, is the leather jacket still available?', timestamp: Date.now() - 86400000 },
            { id: 'm2', senderId: 'u2', text: 'Hey Alice, yes it is!', timestamp: Date.now() - 86000000 },
        ]
    },
     {
        id: 'conv2',
        participantIds: ['u1', 'u3'],
        messages: [
            { id: 'm3', senderId: 'u3', text: 'I love the mug you sold me!', timestamp: Date.now() - 86400000 * 3 },
            { id: 'm4', senderId: 'u1', text: 'Glad you like it, Charlie!', timestamp: Date.now() - 86400000 * 2 },
        ]
    }
];