import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getTaskById, getAI-poweredMatches } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { ProviderCard } from '@/components/provider-card';
import {
  MapPin,
  Calendar,
  DollarSign,
  ShieldCheck,
  Award,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

export default function TaskDetailPage({ params }: { params: { id: string } }) {
  const task = getTaskById(params.id);

  if (!task) {
    notFound();
  }

  // This is a placeholder for the AI matching functionality
  const suggestedProviders = getAI-poweredMatches(task.category);

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">
                  {task.category}
                </Badge>
                <CardTitle className="text-3xl font-headline">
                  {task.title}
                </CardTitle>
                <div className="flex items-center text-sm text-muted-foreground space-x-4 pt-2">
                  <div className="flex items-center">
                    <MapPin className="mr-1.5 h-4 w-4" /> {task.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="mr-1.5 h-4 w-4" /> Due by {task.desiredDate}
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="mr-1.5 h-4 w-4" /> Budget ${task.budget}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">{task.description}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Submit Your Quote</CardTitle>
                <CardDescription>
                  Think you're the right person for the job? Send a quote to the
                  customer.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-grow">
                    <label htmlFor="amount" className="text-sm font-medium">Quote Amount ($)</label>
                    <Input id="amount" type="number" placeholder="e.g., 180" />
                  </div>
                  <Button className="self-end bg-accent text-accent-foreground hover:bg-accent/90">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Submit Quote
                  </Button>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium">Include a message (optional)</label>
                  <Textarea
                    id="message"
                    placeholder="Introduce yourself and explain why you're a good fit for this task."
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quotes Received ({task.quotes.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {task.quotes.length > 0 ? (
                  task.quotes.map((quote) => (
                    <div key={quote.id} className="flex flex-col sm:flex-row gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={quote.provider.avatar.imageUrl} data-ai-hint={quote.provider.avatar.imageHint} />
                        <AvatarFallback>
                          {quote.provider.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <Link href={`/providers/${quote.provider.id}`} className="font-semibold hover:underline">{quote.provider.name}</Link>
                            <div className="text-sm text-muted-foreground">
                              {quote.provider.tagline}
                            </div>
                            {quote.provider.backgroundChecked && <Badge variant="outline" className="mt-1 border-green-500 text-green-600"><ShieldCheck className="mr-1 h-3 w-3" /> Background Checked</Badge>}
                          </div>
                           <div className="text-right flex-shrink-0">
                            <div className="text-xl font-bold text-primary">${quote.amount}</div>
                             <Button size="sm" className="mt-1">Accept Quote</Button>
                          </div>
                        </div>
                        <p className="mt-2 p-3 bg-muted/50 rounded-md text-sm text-foreground/80">{quote.message}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-4">
                    No quotes have been submitted for this task yet.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>About the Customer</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={task.customer.avatar.imageUrl} data-ai-hint={task.customer.avatar.imageHint} />
                  <AvatarFallback>
                    {task.customer.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-bold">{task.customer.name}</div>
                  <div className="text-sm text-muted-foreground">
                    Member since 2023
                  </div>
                </div>
              </CardContent>
            </Card>

             <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                    <Sparkles className="mr-2 h-5 w-5 text-accent" />
                    AI-Suggested Providers
                </CardTitle>
                <CardDescription>
                  Here are some top-rated providers who might be a great fit for this task.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {suggestedProviders.map(provider => (
                   <Link href={`/providers/${provider.id}`} key={provider.id}>
                    <div className="flex items-center space-x-3 p-2 rounded-md hover:bg-muted">
                        <Avatar className="h-10 w-10">
                            <AvatarImage src={provider.avatar.imageUrl} data-ai-hint={provider.avatar.imageHint} />
                            <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-sm">{provider.name}</p>
                            <p className="text-xs text-muted-foreground">{provider.tagline}</p>
                        </div>
                    </div>
                   </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
