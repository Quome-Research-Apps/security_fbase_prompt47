import {
  Briefcase,
  Brush,
  Hammer,
  Home,
  Leaf,
  Wrench,
} from 'lucide-react';
import type {
  Provider,
  Customer,
  Review,
  Task,
  Quote,
  Category,
} from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
  const img = PlaceHolderImages.find((p) => p.id === id);
  if (!img) {
    throw new Error(`Placeholder image with id "${id}" not found.`);
  }
  return img;
};

const USERS: (Provider | Customer)[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    avatar: findImage('user-1'),
    type: 'provider',
    skills: ['Home Cleaning', 'Organizing'],
    hourlyRate: 30,
    availability: 'Weekdays, 9am - 5pm',
    portfolio: [findImage('portfolio-3')],
    rating: 4.9,
    backgroundChecked: true,
    location: 'San Francisco, CA',
    tagline: 'Meticulous cleaning for a sparkling home.',
    reviews: [],
  },
  {
    id: 'user-2',
    name: 'Bob Williams',
    avatar: findImage('user-2'),
    type: 'provider',
    skills: ['Handyman', 'Furniture Assembly', 'TV Mounting'],
    hourlyRate: 55,
    availability: 'Weekends',
    portfolio: [findImage('portfolio-1'), findImage('portfolio-5'), findImage('portfolio-6')],
    rating: 4.8,
    backgroundChecked: true,
    location: 'Oakland, CA',
    tagline: 'Your reliable go-to for all home repairs.',
    reviews: [],
  },
  {
    id: 'user-3',
    name: 'Charlie Brown',
    avatar: findImage('user-3'),
    type: 'customer',
  },
  {
    id: 'user-4',
    name: 'Diana Prince',
    avatar: findImage('user-4'),
    type: 'customer',
  },
  {
    id: 'user-5',
    name: 'Ethan Hunt',
    avatar: findImage('user-5'),
    type: 'provider',
    skills: ['Gardening', 'Lawn Care'],
    hourlyRate: 40,
    availability: 'Mon, Wed, Fri mornings',
    portfolio: [findImage('portfolio-4')],
    rating: 4.7,
    backgroundChecked: false,
    location: 'San Francisco, CA',
    tagline: 'Transforming gardens with a green thumb.',
    reviews: [],
  },
   {
    id: 'user-6',
    name: 'Fiona Glenanne',
    avatar: findImage('user-6'),
    type: 'provider',
    skills: ['Painting', 'Interior Design'],
    hourlyRate: 65,
    availability: 'Flexible',
    portfolio: [findImage('portfolio-2')],
    rating: 5.0,
    backgroundChecked: true,
    location: 'Berkeley, CA',
    tagline: 'Bringing color and life to your space.',
    reviews: [],
  },
];

const REVIEWS: Review[] = [
  {
    id: 'review-1',
    author: {
      id: 'user-3',
      name: 'Charlie Brown',
      avatar: findImage('user-3'),
    },
    rating: 5,
    comment:
      'Alice was fantastic! Our apartment has never been cleaner. She was professional, thorough, and very friendly. Highly recommend!',
    createdAt: '2023-10-26',
  },
  {
    id: 'review-2',
    author: {
      id: 'user-4',
      name: 'Diana Prince',
      avatar: findImage('user-4'),
    },
    rating: 5,
    comment:
      "Bob is a lifesaver. He assembled a complex bookshelf for me in no time and even mounted my TV perfectly. I'll definitely hire him again.",
    createdAt: '2023-10-25',
  },
  {
    id: 'review-3',
    author: {
      id: 'user-3',
      name: 'Charlie Brown',
      avatar: findImage('user-3'),
    },
    rating: 4,
    comment:
      'Bob did a great job, but was a little late. The work itself was top-notch.',
    createdAt: '2023-09-15',
  },
];

// Assign reviews to providers
(USERS.find(u => u.id === 'user-1') as Provider).reviews.push(REVIEWS[0]);
(USERS.find(u => u.id === 'user-2') as Provider).reviews.push(REVIEWS[1], REVIEWS[2]);

const TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Deep clean a 2-bedroom apartment',
    description:
      'I need a thorough deep clean of my 2-bedroom, 1-bathroom apartment in preparation for moving out. This includes kitchen appliances, inside cabinets, windows, and baseboards.',
    category: 'Home Cleaning',
    location: 'Mission District, SF',
    budget: 200,
    desiredDate: '2023-11-15',
    status: 'open',
    customer: USERS.find((u) => u.id === 'user-3') as Customer,
    quotes: [],
  },
  {
    id: 'task-2',
    title: 'Assemble IKEA bookshelf and mount TV',
    description:
      'I have a new BILLY bookshelf from IKEA that needs to be assembled and secured to the wall. I also need a 55-inch TV mounted on a drywall surface.',
    category: 'Handyman',
    location: 'Downtown Oakland',
    budget: 150,
    desiredDate: '2023-11-10',
    status: 'assigned',
    customer: USERS.find((u) => u.id === 'user-4') as Customer,
    assignedProvider: USERS.find((u) => u.id === 'user-2') as Provider,
    quotes: [],
  },
  {
    id: 'task-3',
    title: 'Garden weeding and planting new flowers',
    description:
      'My front yard garden is overgrown with weeds. I need someone to clear them out and plant some new seasonal flowers. I can provide the flowers.',
    category: 'Gardening',
    location: 'North Berkeley',
    budget: 100,
    desiredDate: '2023-11-12',
    status: 'open',
    customer: USERS.find((u) => u.id === 'user-3') as Customer,
    quotes: [],
  },
   {
    id: 'task-4',
    title: 'Paint a single accent wall in living room',
    description: 'Looking for a professional painter to paint one accent wall (approx 12ft x 9ft) in my living room. I have the paint and supplies ready. The color is dark blue.',
    category: 'Painting',
    location: 'Noe Valley, SF',
    budget: 250,
    desiredDate: '2023-11-18',
    status: 'open',
    customer: USERS.find((u) => u.id === 'user-4') as Customer,
    quotes: [],
  },
];

const QUOTES: Quote[] = [
    {
        id: 'quote-1',
        provider: USERS.find((u) => u.id === 'user-1') as Provider,
        amount: 180,
        message: "I can do a thorough move-out clean for you. My price includes all supplies.",
        createdAt: '2023-10-28',
    },
    {
        id: 'quote-2',
        provider: USERS.find((u) => u.id === 'user-2') as Provider,
        amount: 160,
        message: "I have extensive experience with IKEA furniture and TV mounting. I can get this done quickly and securely.",
        createdAt: '2023-10-27',
    },
];

TASKS.find(t => t.id === 'task-1')?.quotes.push(QUOTES[0]);
TASKS.find(t => t.id === 'task-2')?.quotes.push(QUOTES[1]);


const CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Handyman', icon: <Hammer /> },
  { id: 'cat-2', name: 'Home Cleaning', icon: <Home /> },
  { id: 'cat-3', name: 'Painting', icon: <Brush /> },
  { id: 'cat-4', name: 'Gardening', icon: <Leaf /> },
  { id: 'cat-5', name: 'Plumbing', icon: <Wrench /> },
  { id: 'cat-6', name: 'Moving Help', icon: <Briefcase /> },
];

// --- Data Fetching Functions ---

export function getTasks() {
  return TASKS;
}

export function getTaskById(id: string) {
  return TASKS.find((task) => task.id === id);
}

export function getFeaturedTasks() {
    return TASKS.filter(task => task.status === 'open').slice(0, 3);
}

export function getProviders() {
    return USERS.filter(user => user.type === 'provider') as Provider[];
}

export function getProviderById(id: string) {
    return USERS.find(user => user.id === id && user.type === 'provider') as Provider | undefined;
}

export function getCategories() {
  return CATEGORIES;
}

/**
 * Mocks an AI-powered provider matching flow.
 * In a real application, this would call a GenAI model with task details.
 * @param taskCategory The category of the task to match.
 * @returns A ranked list of suitable providers.
 */
export function getAI-poweredMatches(taskCategory: string): Provider[] {
    const allProviders = getProviders();
    // Simple logic: prioritize providers with the skill, then by rating.
    const matches = allProviders
        .filter(provider => provider.skills.includes(taskCategory))
        .sort((a, b) => b.rating - a.rating);
    
    const nonMatches = allProviders
        .filter(provider => !provider.skills.includes(taskCategory))
        .sort(() => Math.random() - 0.5); // Randomize others

    return [...matches, ...nonMatches].slice(0, 5); // Return top 5
}
