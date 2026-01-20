import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle,
  MessageSquare,
  Search,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { getFeaturedTasks, getCategories } from '@/lib/data';
import { TaskCard } from '@/components/task-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredTasks = getFeaturedTasks();
  const categories = getCategories();
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-primary/80" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-primary-foreground">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Get it done with TaskVerse
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl">
            From house cleaning to handyman services, find trusted and skilled
            local professionals for any task.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/post-task">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Post a Task
              </Button>
            </Link>
            <Link href="/tasks">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Browse Tasks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section id="categories" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">
            Explore by category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {categories.map((category) => (
              <Link href="/tasks" key={category.id}>
                <Card className="group hover:shadow-lg transition-shadow duration-300 text-center">
                  <CardContent className="p-6 flex flex-col items-center justify-center">
                    <div className="mb-4 p-4 bg-accent/10 rounded-full text-accent">
                      {category.icon}
                    </div>
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12 font-headline">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Post Your Task</h3>
              <p className="text-muted-foreground">
                Describe what you need done, set your budget, and post your task
                for free.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                2. Get Quotes
              </h3>
              <p className="text-muted-foreground">
                Receive quotes from skilled providers, review their profiles,
                and choose the best fit.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground mb-4">
                <CheckCircle className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Get It Done</h3>
              <p className="text-muted-foreground">
                Schedule a time, pay securely through the platform, and leave a
                review once complete.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="featured-tasks" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold font-headline">
              Featured Tasks
            </h2>
            <Link href="/tasks">
              <Button variant="link" className="text-accent">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
