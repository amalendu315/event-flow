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
import { ArrowRight } from "lucide-react";

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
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

  return (
    <Card className="w-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 animate-fade-in-up bg-card group">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden h-56">
          <Image
            alt={event.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
            data-ai-hint={categoryHints[event.category]}
            fill
            src={event.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <Badge variant="secondary" className="absolute top-4 right-4">
            {event.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6">
        <div className="flex-1">
          <CardTitle className="text-2xl font-headline leading-tight h-16 mb-2">
            {event.name}
          </CardTitle>
          <p className="text-base text-muted-foreground line-clamp-3 h-[72px]">
            {event.description}
          </p>
        </div>
      </CardContent>
      <CardFooter className="p-6 flex justify-between items-center bg-muted/30">
        <div>
          <p className="text-sm text-muted-foreground">Starting From</p>
          <p className="text-xl font-bold">₹{event.price.toLocaleString()}</p>
        </div>
        <BookingModal event={event} />
      </CardFooter>
    </Card>
  );
}
