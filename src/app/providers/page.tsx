import { getProviders, getCategories } from '@/lib/data';
import { ProviderCard } from '@/components/provider-card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function ProvidersPage() {
  const providers = getProviders();
  const categories = getCategories();

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight font-headline">
          Find Trusted Professionals
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse our community of skilled and vetted service providers.
        </p>
      </div>

       <div className="mb-8 p-4 bg-card rounded-lg shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium mb-1">
              Search by skill or name
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input id="search" placeholder="e.g., 'plumber' or 'Alice J.'" className="pl-10"/>
            </div>
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium mb-1">
              Skill
            </label>
            <Select>
              <SelectTrigger id="category">
                <SelectValue placeholder="All Skills" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Skills</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.name.toLowerCase()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Filter Providers</Button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {providers.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </div>
    </div>
  );
}
