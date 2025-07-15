export type Event = {
  id: string;
  name: string;
  date: string; // Can be repurposed for internal tracking, or removed.
  location: string;
  description: string;
  image: string;
  price: number; // Starting price
  category:
    | "Weddings"
    | "Corporate"
    | "Private Parties"
    | "Festivals"
    | "Music"
    | "Workshop"
    | "Conference"
    | "Art"
    | "Food & Drink"
    | "Sports";
};

export type Booking = {
  id: string;
  eventId: string;
  eventName: string;
  customerName: string;
  customerEmail: string;
  tickets: number; // Represents a single service booking, so will be 1.
  totalPrice: number;
  bookingDate: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  totalBookings: number;
  totalSpent: number;
  lastBookingDate: string;
};
