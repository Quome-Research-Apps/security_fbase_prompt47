import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck } from 'lucide-react';
import type { Provider } from '@/lib/types';
import { StarRating } from '@/components/star-rating';

type ProviderCardProps = {
  provider: Provider;
};

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <Link href={`/providers/${provider.id}`}>
      <Card className="h-full flex flex-col hover:border-primary transition-colors duration-300 group">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center text-center">
            <Avatar className="h-24 w-24 mb-4">
              <AvatarImage src={provider.avatar.imageUrl} alt={provider.name} data-ai-hint={provider.avatar.imageHint} />
              <AvatarFallback>{provider.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{provider.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{provider.tagline}</p>
            <div className="flex items-center mt-2">
                <StarRating rating={provider.rating} />
                <span className="text-xs text-muted-foreground ml-2">({provider.reviews.length} reviews)</span>
            </div>
          </div>
        </CardContent>
        <CardContent className="flex-grow">
            <div className="flex flex-wrap justify-center gap-2">
                {provider.skills.slice(0, 3).map(skill => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
            </div>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          {provider.backgroundChecked && (
             <Badge variant="outline" className="border-green-500 text-green-600"><ShieldCheck className="mr-1 h-3 w-3" /> Checked</Badge>
          )}
          <div className="text-lg font-semibold text-right flex-grow">
            ${provider.hourlyRate}<span className="text-sm font-normal text-muted-foreground">/hr</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
