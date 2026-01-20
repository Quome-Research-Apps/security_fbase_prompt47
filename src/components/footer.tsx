import Link from 'next/link';
import { Blocks, Twitter, Facebook, Instagram } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Blocks className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg font-headline">TaskVerse</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Your trusted partner for getting things done.
            </p>
            <div className="flex space-x-4">
              <Link href="#">
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Twitter className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="#">
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Facebook className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="#">
                <Button variant="ghost" size="icon" className="text-muted-foreground">
                  <Instagram className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Handyman</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Cleaning</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Gardening</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Moving</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">About</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Careers</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Press</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Help Center</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Trust & Safety</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-primary">Contact Us</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} TaskVerse, Inc. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm">
            <Link href="#" className="text-muted-foreground hover:text-primary">Terms of Service</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
