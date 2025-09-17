import Link from 'next/link';
import { Car, MessageCircle, User, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { users } from '@/lib/data';
import { Badge } from './ui/badge';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="text-muted-foreground transition-colors hover:text-foreground">
    {children}
  </Link>
);

export default function Header() {
  const currentUserId = '2'; // Assuming current user is Ana Garcia (id: 2)
  const currentUser = users.find(u => u.id === currentUserId);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Car className="h-6 w-6 text-primary" />
            <span className="font-bold">Cuenca Connect</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <NavLink href="/">Search</NavLink>
            <NavLink href="/offer-trip">Offer Trip</NavLink>
            <NavLink href="/messages">Messages</NavLink>
          </nav>
        </div>

        <div className="flex w-full items-center justify-between md:hidden">
          <Link href="/" className="flex items-center space-x-2">
             <Car className="h-6 w-6 text-primary" />
            <span className="font-bold">Cuenca Connect</span>
          </Link>
           <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <svg strokeWidth="1.5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5"><path d="M3 5H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M3 12H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path><path d="M3 19H21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="grid gap-6 text-lg font-medium mt-8">
                <NavLink href="/">Search</NavLink>
                <NavLink href="/offer-trip">Offer Trip</NavLink>
                <NavLink href="/messages">Messages</NavLink>
                <NavLink href={`/profile/${currentUserId}`}>Profile</NavLink>
                 {!currentUser?.isVerified && (
                  <Link href="/verify" className="flex items-center gap-2 text-destructive">
                    <ShieldAlert className="w-5 h-5" />
                    Verify Account
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <div className="items-center justify-end flex-1 hidden md:flex space-x-2">
            {!currentUser?.isVerified && (
              <Button variant="destructive" asChild>
                <Link href="/verify">
                  <ShieldAlert className="w-4 h-4 mr-2" />
                  Verify Account
                </Link>
              </Button>
            )}
          <Button variant="ghost" size="icon" asChild>
            <Link href={`/profile/${currentUserId}`}>
              <User className="h-5 w-5" />
              <span className="sr-only">Profile</span>
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
