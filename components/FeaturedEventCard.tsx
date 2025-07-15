import Image from "next/image";
import type { Event } from "../lib/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { BookingModal } from "./BookingModal";
import { CountdownTimer } from "./CountdownTimer";
import { Tag } from "lucide-react";

interface FeaturedEventCardProps {
  event: Event;
}

export function FeaturedEventCard({ event }: FeaturedEventCardProps) {
  const categoryHints: Record<Event["category"], string> = {
    Weddings: "wedding couple",
    Corporate: "business meeting",
    "Private Parties": "birthday celebration",
    Festivals: "music festival",
    Music: "concert festival",
    Workshop: "education class",
    Conference: "business seminar",
    Art: "gallery museum",
    "Food & Drink": "restaurant dining",
    Sports: "stadium game",
  };

  const discountPrice = event.price * 0.8; // 20% discount
  // Offer ends 3 days from now
  const offerEndDate = new Date();
  offerEndDate.setDate(offerEndDate.getDate() + 3);

  return (
    <Card className="w-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 bg-card group border-primary/50 border-2">
      <CardHeader className="p-0 relative">
        <div className="absolute top-0 left-0 bg-primary text-primary-foreground py-1 px-3 rounded-br-lg z-10 flex items-center gap-1">
          <Tag className="w-4 h-4" />
          <span className="text-sm font-bold">Special Offer</span>
        </div>
        <div className="relative overflow-hidden h-56">
          <Image
            alt={event.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={categoryHints[event.category]}
            fill
            src={event.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <Badge
            variant="destructive"
            className="absolute top-4 right-4 animate-pulse"
          >
            20% OFF
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <div className="flex-1">
          <CardTitle className="text-2xl font-headline leading-tight h-16 mb-2">
            {event.name}
          </CardTitle>
          <p className="text-base text-muted-foreground line-clamp-2 h-[48px]">
            {event.description}
          </p>
        </div>
        <div className="mt-4">
          <CountdownTimer targetDate={offerEndDate.toISOString()} />
        </div>
      </CardContent>
      <CardFooter className="p-6 flex justify-between items-center bg-muted/30">
        <div>
          <p className="text-sm text-muted-foreground line-through">
            ₹{event.price.toLocaleString()}
          </p>
          <p className="text-2xl font-bold text-primary">
            ₹{discountPrice.toLocaleString()}
          </p>
        </div>
        <BookingModal event={event} />
      </CardFooter>
    </Card>
  );
}
