export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
};

export type Trip = {
  id: string;
  driverId: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  seatsAvailable: number;
  seatsTotal: number;
};

export type Review = {
  id: string;
  authorId: string;
  content: string;
  rating: number;
  createdAt: string;
};

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  isOwn?: boolean;
};

export type Conversation = {
  id: string;
  participant: User;
  messages: Message[];
};
