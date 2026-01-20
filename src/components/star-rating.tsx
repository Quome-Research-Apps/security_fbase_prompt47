'use client';

import { Star, StarHalf, StarOff } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  rating: number;
  totalStars?: number;
  className?: string;
  iconSize?: number;
};

export function StarRating({
  rating,
  totalStars = 5,
  className,
  iconSize = 4,
}: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? 1 : 0;
  const emptyStars = totalStars - fullStars - halfStar;

  if (rating === 0) {
    return (
      <div className={cn('flex items-center gap-0.5 text-muted-foreground', className)}>
        <StarOff className={`h-${iconSize} w-${iconSize}`} />
        <span className="text-xs ml-1">No ratings yet</span>
      </div>
    );
  }

  return (
    <div className={cn('flex items-center gap-0.5 text-accent', className)}>
      {Array(fullStars)
        .fill(0)
        .map((_, i) => (
          <Star key={`full-${i}`} className={`h-${iconSize} w-${iconSize}`} fill="currentColor" />
        ))}
      {halfStar === 1 && <StarHalf className={`h-${iconSize} w-${iconSize}`} fill="currentColor" />}
      {Array(emptyStars)
        .fill(0)
        .map((_, i) => (
          <Star key={`empty-${i}`} className={`h-${iconSize} w-${iconSize}`} />
        ))}
    </div>
  );
}
