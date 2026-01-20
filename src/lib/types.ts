import type { ImagePlaceholder } from './placeholder-images';

export type User = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
  type: 'customer' | 'provider';
};

export type Review = {
  id: string;
  author: Pick<User, 'id' | 'name' | 'avatar'>;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Provider = User & {
  type: 'provider';
  skills: string[];
  hourlyRate: number;
  availability: string;
  portfolio: ImagePlaceholder[];
  reviews: Review[];
  rating: number;
  backgroundChecked: boolean;
  location: string;
  tagline: string;
};

export type Customer = User & {
  type: 'customer';
};

export type Quote = {
  id: string;
  provider: Provider;
  amount: number;
  message: string;
  createdAt: string;
};

export type Task = {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  budget: number;
  desiredDate: string;
  status: 'open' | 'assigned' | 'completed' | 'cancelled';
  customer: Customer;
  quotes: Quote[];
  assignedProvider?: Provider;
};

export type Category = {
  id: string;
  name: string;
  icon: React.ReactNode;
};
