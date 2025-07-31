import type { Product, User, Order } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Elegant Leather Wallet',
    description: 'A sleek and durable leather wallet with multiple card slots and a cash compartment. Perfect for everyday use.',
    price: 49.99,
    stock_quantity: 50,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-01-15T09:30:00Z',
    updatedAt: '2023-01-15T09:30:00Z',
  },
  {
    id: '2',
    name: 'Wireless Bluetooth Headphones',
    description: 'Immerse yourself in high-fidelity sound with these noise-cancelling Bluetooth headphones. 20-hour battery life.',
    price: 129.99,
    stock_quantity: 25,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-02-20T14:00:00Z',
    updatedAt: '2023-02-20T14:00:00Z',
  },
  {
    id: '3',
    name: 'Stainless Steel Water Bottle',
    description: 'Stay hydrated with this 24oz insulated water bottle. Keeps drinks cold for 24 hours or hot for 12 hours.',
    price: 24.99,
    stock_quantity: 100,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-03-10T11:45:00Z',
    updatedAt: '2023-03-10T11:45:00Z',
  },
  {
    id: '4',
    name: 'Compact Digital Camera',
    description: 'Capture your memories in stunning 4K with this lightweight and easy-to-use digital camera.',
    price: 499.00,
    stock_quantity: 10,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-04-05T18:20:00Z',
    updatedAt: '2023-04-05T18:20:00Z',
  },
  {
    id: '5',
    name: 'Yoga Mat with Carrying Strap',
    description: 'Eco-friendly, non-slip yoga mat for all types of practice. Includes a convenient carrying strap.',
    price: 39.99,
    stock_quantity: 75,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-05-01T08:00:00Z',
    updatedAt: '2023-05-01T08:00:00Z',
  },
  {
    id: '6',
    name: 'Smart Home Hub',
    description: 'Control all your smart devices from one central hub. Compatible with Alexa, Google Assistant, and Apple HomeKit.',
    price: 89.50,
    stock_quantity: 30,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-06-12T12:10:00Z',
    updatedAt: '2023-06-12T12:10:00Z',
  },
  {
    id: '7',
    name: 'Gourmet Coffee Bean Sampler',
    description: 'Explore a world of flavor with this sampler pack of four unique, ethically-sourced coffee beans.',
    price: 34.99,
    stock_quantity: 0,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-07-01T10:00:00Z',
    updatedAt: '2023-07-01T10:00:00Z',
  },
  {
    id: '8',
    name: 'Portable Power Bank',
    description: 'Charge your devices on the go with this 20,000mAh power bank. Features two USB-A ports and one USB-C port.',
    price: 45.00,
    stock_quantity: 200,
    imageUrl: 'https://placehold.co/600x400.png',
    createdAt: '2023-08-11T15:00:00Z',
    updatedAt: '2023-08-11T15:00:00Z',
  },
];

export const users: User[] = [
    { id: '1', firstName: 'Alice', lastName: 'Smith', email: 'alice@example.com', status: 'Active', createdAt: '2023-01-10T10:00:00Z' },
    { id: '2', firstName: 'Bob', lastName: 'Johnson', email: 'bob@example.com', status: 'Active', createdAt: '2023-02-15T11:30:00Z' },
    { id: '3', firstName: 'Charlie', lastName: 'Williams', email: 'charlie@example.com', status: 'Blocked', createdAt: '2023-03-20T14:00:00Z' },
    { id: '4', firstName: 'Diana', lastName: 'Miller', email: 'diana@example.com', status: 'Active', createdAt: '2023-04-25T16:45:00Z' },
];

export const orders: Order[] = [
    {
        id: 'ORD001',
        customerId: '1',
        customerName: 'Alice Smith',
        items: [
            { productId: '2', productName: 'Wireless Bluetooth Headphones', quantity: 1, price: 129.99 },
            { productId: '3', productName: 'Stainless Steel Water Bottle', quantity: 2, price: 24.99 },
        ],
        total: 179.97,
        status: 'Shipped',
        date: '2023-07-15T10:30:00Z',
        shippingAddress: { line1: '123 Maple St', city: 'Springfield', state: 'IL', zip: '62704', country: 'USA' }
    },
    {
        id: 'ORD002',
        customerId: '2',
        customerName: 'Bob Johnson',
        items: [
            { productId: '5', productName: 'Yoga Mat with Carrying Strap', quantity: 1, price: 39.99 },
        ],
        total: 39.99,
        status: 'Delivered',
        date: '2023-07-18T14:00:00Z',
        shippingAddress: { line1: '456 Oak Ave', city: 'Shelbyville', state: 'IL', zip: '62565', country: 'USA' }
    },
    {
        id: 'ORD003',
        customerId: '1',
        customerName: 'Alice Smith',
        items: [
            { productId: '8', productName: 'Portable Power Bank', quantity: 1, price: 45.00 },
        ],
        total: 45.00,
        status: 'Pending',
        date: '2023-07-20T09:00:00Z',
        shippingAddress: { line1: '123 Maple St', city: 'Springfield', state: 'IL', zip: '62704', country: 'USA' }
    }
]
