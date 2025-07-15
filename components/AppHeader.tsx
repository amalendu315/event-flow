"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu, Sprout } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const routes = [
  { href: "/#services", label: "Services" },
  { href: "/#how-it-works", label: "Process" },
  { href: "/#testimonials", label: "Testimonials" },
];

export function AppHeader() {
  const { user, login, logout } = useAuth();

  return (
    <header className="px-4 lg:px-6 h-20 flex items-center bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b">
      <Link className="flex items-center justify-center" href="/">
        <Sprout className="h-8 w-8 text-primary" />
        <span className="ml-3 text-2xl font-bold font-headline">EventFlow</span>
      </Link>
      <nav className="ml-auto hidden gap-4 sm:gap-6 lg:flex">
        {routes.map((route) => (
          <Link
            key={route.href}
            className="text-base font-medium text-foreground hover:text-primary transition-colors"
            href={route.href}
          >
            {route.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-10 w-10 rounded-full"
                >
                  <Avatar>
                    <AvatarImage
                      src={`https://i.pravatar.cc/40?u=${user.id}`}
                    />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user.name}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard">My Bookings</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" onClick={() => login("c1")}>
                Client Login
              </Button>
              <Button>Get a Quote</Button>
            </>
          )}
        </div>
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button size="icon" variant="outline">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <Link className="flex items-center mb-6" href="/">
                <Sprout className="h-6 w-6 text-primary" />
                <span className="ml-2 text-xl font-bold font-headline">
                  EventFlow
                </span>
              </Link>
              <div className="grid gap-4 py-4">
                {routes.map((route) => (
                  <Link
                    key={route.href}
                    className="text-lg font-medium hover:text-primary transition-colors"
                    href={route.href}
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
              <div className="border-t pt-4 mt-4 space-y-2">
                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="block text-lg font-medium hover:text-primary transition-colors"
                    >
                      My Bookings
                    </Link>
                    <button
                      onClick={logout}
                      className="w-full text-left text-lg font-medium hover:text-primary transition-colors"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Button className="w-full" onClick={() => login("c1")}>
                    Client Login
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
