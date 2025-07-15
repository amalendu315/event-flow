import Link from "next/link";
import { Sprout, Twitter, Instagram, Facebook } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <Link className="flex items-center" href="/">
              <Sprout className="h-8 w-8 text-primary" />
              <span className="ml-3 text-2xl font-bold font-headline">
                EventFlow
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              Crafting unforgettable memories, one event at a time. Your vision,
              our passion.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Twitter />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Instagram />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <Facebook />
                </Link>
              </Button>
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-3 font-headline">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#services"
                  className="text-muted-foreground hover:text-primary"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="text-muted-foreground hover:text-primary"
                >
                  Our Process
                </Link>
              </li>
              <li>
                <Link
                  href="/#testimonials"
                  className="text-muted-foreground hover:text-primary"
                >
                  Testimonials
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-semibold mb-3 font-headline">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/terms"
                  className="text-muted-foreground hover:text-primary"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-muted-foreground hover:text-primary"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-semibold mb-3 font-headline">
              Subscribe to our newsletter
            </h4>
            <p className="text-muted-foreground text-sm">
              Get the latest news, articles, and resources, sent to your inbox
              weekly.
            </p>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input type="email" placeholder="Email" />
              <Button type="submit">Subscribe</Button>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} EventFlow Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
