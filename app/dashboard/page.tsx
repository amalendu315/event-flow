"use client";
import { AppLayout } from "../../components/AppLayout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/button";
import { bookings } from "../../lib/data";
import Image from "next/image";
import { Ticket, Calendar, MapPin } from "lucide-react";

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return (
      <AppLayout>
        <div className="flex-1 flex items-center justify-center text-center">
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Please log in</h1>
            <p className="text-muted-foreground">
              You need to be logged in to view your dashboard.
            </p>
          </div>
        </div>
      </AppLayout>
    );
  }

  const userBookings = bookings.slice(0, 2); // Mocked data

  return (
    <AppLayout>
      <main className="flex-1 py-12 md:py-16 lg:py-20 bg-muted/20">
        <div className="container px-4 md:px-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight font-headline">
              My Dashboard
            </h1>
            <p className="text-muted-foreground">
              Welcome back, {user.name}! Here are your upcoming events.
            </p>
          </div>

          <div className="grid gap-8">
            {userBookings.length > 0 ? (
              userBookings.map((booking) => (
                <Card key={booking.id} className="overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-1/3">
                      <Image
                        src="https://images.unsplash.com/photo-1604208316281-376895349257?q=80&w=1770&auto=format&fit=crop"
                        alt={booking.eventName}
                        width={400}
                        height={250}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="flex-1">
                      <CardHeader>
                        <CardTitle className="font-headline text-2xl">
                          {booking.eventName}
                        </CardTitle>
                        <CardDescription>
                          Booking ID: {booking.id}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {new Date(booking.bookingDate).toLocaleDateString(
                              "en-IN",
                              { day: "numeric", month: "long", year: "numeric" }
                            )}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Ticket className="w-4 h-4" />
                          <span>{booking.tickets} Ticket(s)</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>City Palace, Jaipur</span>
                        </div>
                      </CardContent>
                      <CardFooter>
                        <Button>View E-Tickets</Button>
                      </CardFooter>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h2 className="text-xl font-semibold">No Bookings Yet</h2>
                <p className="text-muted-foreground mt-2">
                  You haven't booked any events. Time to explore!
                </p>
                <Button asChild className="mt-4">
                  <a href="/#events">Find Events</a>
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </AppLayout>
  );
}
