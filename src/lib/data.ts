import { User, Trip, Review, Message, Conversation } from '@/lib/types';
import { subDays, format } from 'date-fns';

export const users: User[] = [
  {
    id: '1',
    name: 'Carlos Perez',
    avatarUrl: 'https://picsum.photos/seed/1/100/100',
    rating: 4.9,
    reviewsCount: 124,
    isVerified: true,
  },
  {
    id: '2',
    name: 'Ana Garcia',
    avatarUrl: 'https://picsum.photos/seed/2/100/100',
    rating: 4.8,
    reviewsCount: 88,
    isVerified: false,
  },
  {
    id: '3',
    name: 'Luis Rodriguez',
    avatarUrl: 'https://picsum.photos/seed/3/100/100',
    rating: 4.7,
    reviewsCount: 56,
    isVerified: false,
  },
  {
    id: '4',
    name: 'Sofia Martinez',
    avatarUrl: 'https://picsum.photos/seed/4/100/100',
    rating: 5.0,
    reviewsCount: 32,
    isVerified: true,
  },
];

export const trips: Trip[] = [
  {
    id: '1',
    driverId: '1',
    from: 'Loja',
    to: 'Cuenca',
    departureTime: '2024-08-15T08:00:00Z',
    arrivalTime: '2024-08-15T11:00:00Z',
    price: 15,
    seatsAvailable: 2,
    seatsTotal: 3,
  },
  {
    id: '2',
    driverId: '4',
    from: 'Quito',
    to: 'Ambato',
    departureTime: '2024-08-16T10:00:00Z',
    arrivalTime: '2024-08-16T12:00:00Z',
    price: 8,
    seatsAvailable: 1,
    seatsTotal: 2,
  },
  {
    id: '3',
    driverId: '2',
    from: 'Riobamba',
    to: 'Ambato',
    departureTime: '2024-08-17T14:00:00Z',
    arrivalTime: '2024-08-17T15:00:00Z',
    price: 5,
    seatsAvailable: 3,
    seatsTotal: 4,
  },
  {
    id: '4',
    driverId: '1',
    from: 'Cuenca',
    to: 'Loja',
    departureTime: '2024-08-20T09:00:00Z',
    arrivalTime: '2024-08-20T12:00:00Z',
    price: 15,
    seatsAvailable: 3,
    seatsTotal: 3,
  },
    {
    id: '5',
    driverId: '4',
    from: 'Ambato',
    to: 'Quito',
    departureTime: '2024-08-21T18:00:00Z',
    arrivalTime: '2024-08-21T20:00:00Z',
    price: 8,
    seatsAvailable: 2,
    seatsTotal: 2,
  },
  {
    id: '6',
    driverId: '2',
    from: 'Ambato',
    to: 'Riobamba',
    departureTime: '2024-08-22T07:00:00Z',
    arrivalTime: '2024-08-22T08:00:00Z',
    price: 5,
    seatsAvailable: 1,
    seatsTotal: 4,
  },
];

export const reviews: Review[] = [
    { id: '1', authorId: '2', content: 'Carlos is an excellent driver. Very punctual and the car was very clean. Highly recommended!', rating: 5, createdAt: format(subDays(new Date(), 2), "MMM d, yyyy") },
    { id: '2', authorId: '3', content: 'Great trip, very smooth ride and friendly conversation. Would travel again.', rating: 5, createdAt: format(subDays(new Date(), 10), "MMM d, yyyy") },
    { id: '3', authorId: '4', content: 'The trip was good, but we arrived a little late. Otherwise, no complaints.', rating: 4, createdAt: format(subDays(new Date(), 25), "MMM d, yyyy") },
];

const messages1: Message[] = [
    { id: 'm1', senderId: '2', text: "Hi Carlos, just confirming my seat for the trip to Quito tomorrow. Everything still on schedule?", timestamp: subDays(new Date(), 1).toISOString() },
    { id: 'm2', senderId: '1', text: "Hey Ana! Yes, everything is on schedule. See you tomorrow at 8 AM.", timestamp: subDays(new Date(), 1).toISOString() }
];

const messages2: Message[] = [
    { id: 'm3', senderId: '3', text: "Sofia, is it possible to be picked up from the main bus terminal?", timestamp: new Date().toISOString() },
];

export const conversations: Conversation[] = [
    { id: 'c1', participant: users.find(u => u.id === '1')!, messages: messages1 },
    { id: 'c2', participant: users.find(u => u.id === '4')!, messages: messages2 },
    { id: 'c3', participant: users.find(u => u.id === '2')!, messages: [] },
];
