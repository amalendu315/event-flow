import type { Event, Booking, Customer } from "./types";

export const events: Event[] = [
  {
    id: "1",
    name: "Royal Wedding Planning",
    date: "2024-11-01T18:00:00Z",
    location: "Jaipur",
    description:
      "Full-service wedding planning for a majestic and unforgettable royal wedding experience in the heart of Rajasthan.",
    image:
      "https://images.unsplash.com/photo-1593539921679-3382d6f153a7?q=80&w=1770&auto=format&fit=crop",
    price: 500000,
    category: "Weddings",
  },
  {
    id: "2",
    name: "Intimate Beach Wedding",
    date: "2024-10-05T09:00:00Z",
    location: "Goa",
    description:
      "A beautifully curated beach wedding service, perfect for an intimate and scenic celebration by the sea.",
    image:
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1770&auto=format&fit=crop",
    price: 250000,
    category: "Weddings",
  },
  {
    id: "3",
    name: "Corporate Offsite & Team Building",
    date: "2024-11-20T08:30:00Z",
    location: "Lonavala",
    description:
      "End-to-end planning for corporate offsites, including travel, accommodation, activities, and conference facilities.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1771&auto=format&fit=crop",
    price: 350000,
    category: "Corporate",
  },
  {
    id: "4",
    name: "Milestone Birthday Celebration",
    date: "2024-09-22T10:00:00Z",
    location: "Delhi",
    description:
      "Whether it's a 1st or 50th, we plan spectacular birthday parties with custom themes, entertainment, and catering.",
    image:
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1770&auto=format&fit=crop",
    price: 80000,
    category: "Private Parties",
  },
  {
    id: "5",
    name: "Grand Anniversary Gala",
    date: "2024-10-12T19:00:00Z",
    location: "Mumbai",
    description:
      "Celebrate your milestone anniversary with a grand gala. We handle everything from venue selection to guest management.",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1770&auto=format&fit=crop",
    price: 150000,
    category: "Private Parties",
  },
  {
    id: "6",
    name: "Product Launch Event",
    date: "2024-10-26T07:00:00Z",
    location: "Bengaluru",
    description:
      "Create a buzz with a professionally managed product launch event designed to impress media and customers alike.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1770&auto=format&fit=crop",
    price: 400000,
    category: "Corporate",
  },
  {
    id: "7",
    name: "Local Music & Arts Festival",
    date: "2024-09-28T20:00:00Z",
    location: "Pune",
    description:
      "Full-scale management for community festivals, including artist booking, vendor coordination, and ticketing.",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1770&auto=format&fit=crop",
    price: 750000,
    category: "Festivals",
  },
  {
    id: "8",
    name: "Luxury Themed Party",
    date: "2024-11-09T13:00:00Z",
    location: "Any Metro City",
    description:
      "From Bollywood nights to Casino Royale, we design and execute immersive themed parties for any occasion.",
    image:
      "https://images.unsplash.com/photo-1522158637959-30385a09e0da?q=80&w=1887&auto=format&fit=crop",
    price: 200000,
    category: "Private Parties",
  },
];

export const bookings: Booking[] = [
  {
    id: "b1",
    eventId: "1",
    eventName: "Royal Wedding Planning",
    customerName: "Aarav Sharma",
    customerEmail: "aarav.sharma@example.com",
    tickets: 1,
    totalPrice: 500000.0,
    bookingDate: "2024-08-01T10:30:00Z",
  },
  {
    id: "b2",
    eventId: "3",
    eventName: "Corporate Offsite",
    customerName: "Priya Singh",
    customerEmail: "priya.singh@example.com",
    tickets: 1,
    totalPrice: 350000.0,
    bookingDate: "2024-08-02T14:00:00Z",
  },
  {
    id: "b3",
    eventId: "5",
    eventName: "Grand Anniversary Gala",
    customerName: "Rohan Kumar",
    customerEmail: "rohan.kumar@example.com",
    tickets: 1,
    totalPrice: 150000.0,
    bookingDate: "2024-08-05T18:45:00Z",
  },
  {
    id: "b4",
    eventId: "2",
    eventName: "Intimate Beach Wedding",
    customerName: "Ananya Gupta",
    customerEmail: "ananya.gupta@example.com",
    tickets: 1,
    totalPrice: 250000.0,
    bookingDate: "2024-08-06T11:00:00Z",
  },
  {
    id: "b5",
    eventId: "1",
    eventName: "Royal Wedding Planning",
    customerName: "Vikram Mehta",
    customerEmail: "vikram.mehta@example.com",
    tickets: 1,
    totalPrice: 500000.0,
    bookingDate: "2024-08-08T09:20:00Z",
  },
];

export const customers: Customer[] = [
  {
    id: "c1",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    totalBookings: 1,
    totalSpent: 500000.0,
    lastBookingDate: "2024-08-01T10:30:00Z",
  },
  {
    id: "c2",
    name: "Priya Singh",
    email: "priya.singh@example.com",
    totalBookings: 1,
    totalSpent: 350000.0,
    lastBookingDate: "2024-08-02T14:00:00Z",
  },
  {
    id: "c3",
    name: "Rohan Kumar",
    email: "rohan.kumar@example.com",
    totalBookings: 1,
    totalSpent: 150000.0,
    lastBookingDate: "2024-08-05T18:45:00Z",
  },
  {
    id: "c4",
    name: "Ananya Gupta",
    email: "ananya.gupta@example.com",
    totalBookings: 1,
    totalSpent: 250000.0,
    lastBookingDate: "2024-08-06T11:00:00Z",
  },
  {
    id: "c5",
    name: "Vikram Mehta",
    email: "vikram.mehta@example.com",
    totalBookings: 1,
    totalSpent: 500000.0,
    lastBookingDate: "2024-08-08T09:20:00Z",
  },
  {
    id: "c6",
    name: "Saanvi Reddy",
    email: "saanvi.reddy@example.com",
    totalBookings: 2,
    totalSpent: 620000.0,
    lastBookingDate: "2024-07-25T15:00:00Z",
  },
];
