import { getTasks } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function DashboardPage() {
  const myTasks = getTasks().filter(t => t.customer.id === 'user-3');
  const myJobs = getTasks().filter(t => t.assignedProvider?.id === 'user-1' || t.status === 'open' && t.category === 'Home Cleaning');

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline">My Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back! Here's an overview of your activity on TaskVerse.
        </p>
      </div>

      <Tabs defaultValue="customer-view" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="customer-view">My Tasks (Customer)</TabsTrigger>
          <TabsTrigger value="provider-view">My Jobs (Provider)</TabsTrigger>
        </TabsList>
        <TabsContent value="customer-view">
          <Card>
            <CardHeader>
              <CardTitle>My Posted Tasks</CardTitle>
              <CardDescription>
                Tasks you have posted and their current status.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {myTasks.map(task => (
                <Card key={task.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4">
                    <div>
                        <Link href={`/tasks/${task.id}`} className="font-semibold hover:underline">{task.title}</Link>
                        <p className="text-sm text-muted-foreground">{task.location}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 md:mt-0">
                        <Badge variant={task.status === 'open' ? 'default' : 'secondary'} className="capitalize">{task.status}</Badge>
                        <Button variant="outline" size="sm">Manage</Button>
                    </div>
                </Card>
               ))}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="provider-view">
           <Card>
            <CardHeader>
              <CardTitle>My Jobs & Opportunities</CardTitle>
              <CardDescription>
                Your assigned jobs and potential new tasks based on your skills.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
               {myJobs.map(task => (
                <Card key={task.id} className="flex flex-col md:flex-row items-start md:items-center justify-between p-4">
                    <div>
                        <Link href={`/tasks/${task.id}`} className="font-semibold hover:underline">{task.title}</Link>
                        <p className="text-sm text-muted-foreground">Budget: ${task.budget} - {task.location}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 md:mt-0">
                        <Badge variant={task.status === 'assigned' ? 'destructive' : 'default'} className="capitalize">{task.status}</Badge>
                        <Button variant="outline" size="sm">View Details</Button>
                    </div>
                </Card>
               ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
