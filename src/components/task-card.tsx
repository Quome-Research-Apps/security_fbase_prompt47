import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, DollarSign } from 'lucide-react';
import type { Task } from '@/lib/types';

type TaskCardProps = {
  task: Task;
};

export function TaskCard({ task }: TaskCardProps) {
  return (
    <Link href={`/tasks/${task.id}`}>
      <Card className="h-full flex flex-col hover:border-primary transition-colors duration-300 group">
        <CardHeader>
          <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">{task.title}</CardTitle>
          <div className="flex items-center pt-2">
            <Avatar className="h-8 w-8 mr-2">
              <AvatarImage src={task.customer.avatar.imageUrl} alt={task.customer.name} data-ai-hint={task.customer.avatar.imageHint} />
              <AvatarFallback>{task.customer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">{task.customer.name}</span>
          </div>
        </CardHeader>
        <CardContent className="flex-grow space-y-3">
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-2 h-4 w-4" />
            <span>{task.location}</span>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="mr-2 h-4 w-4" />
            <span>{task.desiredDate}</span>
          </div>
          <div className="flex items-center text-sm font-semibold text-foreground">
            <DollarSign className="mr-2 h-4 w-4 text-green-600" />
            <span>Budget: ${task.budget}</span>
          </div>
        </CardContent>
        <CardFooter>
          <Badge variant="secondary">{task.category}</Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
