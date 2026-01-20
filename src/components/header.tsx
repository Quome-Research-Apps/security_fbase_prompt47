'use client';

import Link from 'next/link';
import { Blocks, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';

export function Header() {
  const isMobile = useIsMobile();
  const navLinks = [
    { href: '/tasks', label: 'Find Tasks' },
    { href: '/providers', label: 'Find Pros' },
    { href: '/post-task', label: 'Post a Task' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="flex items-center space-x-2">
            <Blocks className="h-6 w-6 text-primary" />
            <span className="font-bold inline-block font-headline">TaskVerse</span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        {isMobile ? (
          <div className="flex-1 flex justify-end">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col h-full">
                  <nav className="flex flex-col items-start space-y-4 text-lg font-medium mt-10">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto flex flex-col space-y-2">
                    <Button variant="outline">Log In</Button>
                    <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                      Sign Up
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-end space-x-2">
            <Button variant="ghost">Log In</Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
