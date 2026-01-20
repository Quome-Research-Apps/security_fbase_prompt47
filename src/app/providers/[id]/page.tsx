import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getProviderById } from '@/lib/data';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { StarRating } from '@/components/star-rating';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  ShieldCheck,
  DollarSign,
  Clock,
  MessageSquarePlus,
} from 'lucide-react';

export default function ProviderProfilePage({
  params,
}: {
  params: { id: string };
}) {
  const provider = getProviderById(params.id);

  if (!provider) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <Card className="overflow-hidden">
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <Avatar className="h-32 w-32 mb-4 border-4 border-background shadow-md">
                  <AvatarImage src={provider.avatar.imageUrl} data-ai-hint={provider.avatar.imageHint} />
                  <AvatarFallback className="text-4xl">{provider.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <h1 className="text-2xl font-bold font-headline">{provider.name}</h1>
                <p className="text-muted-foreground mt-1">{provider.tagline}</p>
                <div className="flex items-center mt-3">
                  <StarRating rating={provider.rating} />
                  <span className="text-sm text-muted-foreground ml-2">
                    {provider.rating.toFixed(1)} ({provider.reviews.length} reviews)
                  </span>
                </div>
                 {provider.backgroundChecked && (
                  <Badge variant="outline" className="mt-3 border-green-500 text-green-600">
                    <ShieldCheck className="mr-1 h-4 w-4" /> Background Checked
                  </Badge>
                )}
              </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                    <div className="flex items-center">
                        <DollarSign className="h-5 w-5 mr-3 text-muted-foreground" />
                        <div>
                            <span className="font-semibold">${provider.hourlyRate}</span>
                            <span className="text-muted-foreground">/hour</span>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Clock className="h-5 w-5 mr-3 text-muted-foreground" />
                        <span>{provider.availability}</span>
                    </div>
                     <Separator />
                     <h4 className="font-semibold">Skills</h4>
                     <div className="flex flex-wrap gap-2">
                         {provider.skills.map(skill => (
                            <Badge key={skill} variant="secondary">{skill}</Badge>
                         ))}
                     </div>
                </CardContent>
            </Card>
            <Button size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Request a Quote</Button>
          </div>
          <div className="lg:col-span-2 space-y-8">
            {provider.portfolio.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  <Carousel className="w-full">
                    <CarouselContent>
                      {provider.portfolio.map((image, index) => (
                        <CarouselItem key={index}>
                          <div className="p-1">
                            <Card className="overflow-hidden">
                                <Image
                                  src={image.imageUrl}
                                  alt={image.description}
                                  width={600}
                                  height={400}
                                  className="w-full aspect-[3/2] object-cover"
                                  data-ai-hint={image.imageHint}
                                />
                            </Card>
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
                <CardDescription>
                  What customers are saying about {provider.name}.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {provider.reviews.map((review) => (
                  <div key={review.id} className="flex gap-4">
                    <Avatar>
                      <AvatarImage src={review.author.avatar.imageUrl} data-ai-hint={review.author.avatar.imageHint} />
                      <AvatarFallback>
                        {review.author.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-semibold">{review.author.name}</p>
                          <p className="text-xs text-muted-foreground">{review.createdAt}</p>
                        </div>
                        <StarRating rating={review.rating} />
                      </div>
                      <p className="mt-2 text-sm text-foreground/80">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                ))}
                <Separator/>
                <div className="space-y-4">
                    <h4 className="font-semibold text-lg flex items-center">
                        <MessageSquarePlus className="mr-2 h-5 w-5" />
                        Leave a Review
                    </h4>
                    <p className="text-sm text-muted-foreground">Share your experience working with {provider.name}.</p>
                    <Button>Write a review</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
