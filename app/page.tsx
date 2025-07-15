import { EventCard } from "../components/EventCard";
import { Button } from "../components/ui/button";
import { events } from "../lib/data";
import { MessageSquare, PenTool, Check } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import Link from "next/link";
import { AppLayout } from "../components/AppLayout";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../components/ui/carousel";
import { FeaturedEventCard } from "../components/FeaturedEventCard";

export default function Home() {
  const featuredEvents = events.slice(3, 7);

  return (
    <AppLayout>
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full h-[90vh] min-h-[700px] flex items-center justify-center text-center text-white overflow-hidden">
          <div className="absolute inset-0 z-0 h-full w-full">
            <Image
              src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2070&auto=format&fit=crop"
              alt="Elegant event setting"
              fill
              priority
              className="object-cover animate-zoom-in-hero"
              data-ai-hint="event table setting"
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 container px-4 md:px-6 space-y-6">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance animate-fade-in-up [animation-delay:0.8s]">
              Where Your Vision Comes to Life
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-balance text-primary-foreground/90 animate-fade-in-up [animation-delay:1s]">
              EventFlow is your partner in creating unforgettable memories. From
              lavish weddings to professional corporate events, we handle every
              detail with precision and passion.
            </p>
            <div className="flex gap-4 justify-center animate-fade-in-up [animation-delay:1.2s]">
              <Button size="lg" asChild>
                <Link href="#services">Our Services</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="#contact">Get a Quote</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="w-full py-16 md:py-24 lg:py-32 bg-background"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-headline">
                Bespoke Planning Services
              </h2>
              <p className="max-w-2xl text-muted-foreground md:text-xl/relaxed">
                We offer a range of customizable packages to bring your dream
                event to life, flawlessly.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {events.slice(0, 3).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section
          id="how-it-works"
          className="w-full py-16 md:py-24 lg:py-32 bg-card"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-headline">
                Our Simple 3-Step Process
              </h2>
              <p className="max-w-2xl text-muted-foreground md:text-xl/relaxed">
                Planning your perfect event is as easy as 1-2-3.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              <div className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <MessageSquare className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-headline">
                  1. Consultation
                </h3>
                <p className="text-muted-foreground">
                  Share your vision, budget, and requirements with us. We'll
                  listen to every detail to understand your dream.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <PenTool className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-headline">
                  2. Custom Plan
                </h3>
                <p className="text-muted-foreground">
                  Our experts craft a tailored plan, including venue, vendors,
                  and a complete timeline for your approval.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 space-y-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-headline">
                  3. Flawless Execution
                </h3>
                <p className="text-muted-foreground">
                  Relax and enjoy your special day as we manage every aspect,
                  ensuring a seamless and memorable experience.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Events Section */}
        <section
          id="featured-events"
          className="w-full py-16 md:py-24 lg:py-32 bg-background"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-headline">
                Limited Time Offers
              </h2>
              <p className="max-w-2xl text-muted-foreground md:text-xl/relaxed">
                Book one of our featured packages now and get an exclusive
                discount!
              </p>
            </div>
            <Carousel opts={{ align: "start", loop: true }} className="w-full">
              <CarouselContent>
                {featuredEvents.map((event) => (
                  <CarouselItem
                    key={event.id}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="p-1">
                      <FeaturedEventCard event={event} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>

        {/* Testimonials Section */}
        <section
          id="testimonials"
          className="w-full py-16 md:py-24 lg:py-32 bg-card"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4 mb-12">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight font-headline">
                Loved by Our Clients
              </h2>
              <p className="max-w-2xl text-muted-foreground md:text-xl/relaxed">
                Don't just take our word for it. Here's what our happy clients
                have to say.
              </p>
            </div>
            <Carousel
              opts={{ align: "start", loop: true }}
              className="w-full max-w-6xl mx-auto"
            >
              <CarouselContent>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="border-2 p-6 flex flex-col items-center text-center bg-background shadow-lg h-full">
                      <Avatar className="w-20 h-20 mb-4 border-4 border-primary/50">
                        <AvatarImage src="https://i.pravatar.cc/100?u=a" />
                        <AvatarFallback>AV</AvatarFallback>
                      </Avatar>
                      <CardContent className="p-0 flex-grow flex flex-col justify-center">
                        <p className="text-muted-foreground mb-4 italic">
                          "EventFlow turned our wedding dreams into reality. The
                          team's attention to detail was incredible. We couldn't
                          have asked for a more perfect day."
                        </p>
                        <p className="font-bold font-headline text-lg">
                          Anjali & Varun
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Wedding Client
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="border-2 p-6 flex flex-col items-center text-center bg-background shadow-lg h-full">
                      <Avatar className="w-20 h-20 mb-4 border-4 border-primary/50">
                        <AvatarImage src="https://i.pravatar.cc/100?u=r" />
                        <AvatarFallback>RK</AvatarFallback>
                      </Avatar>
                      <CardContent className="p-0 flex-grow flex flex-col justify-center">
                        <p className="text-muted-foreground mb-4 italic">
                          "The best corporate offsite we've ever had.
                          Professional, creative, and completely stress-free.
                          EventFlow is our go-to partner now."
                        </p>
                        <p className="font-bold font-headline text-lg">
                          Rohan Kumar
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Corporate Client
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
                <CarouselItem className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-4">
                    <Card className="border-2 p-6 flex flex-col items-center text-center bg-background shadow-lg h-full">
                      <Avatar className="w-20 h-20 mb-4 border-4 border-primary/50">
                        <AvatarImage src="https://i.pravatar.cc/100?u=s" />
                        <AvatarFallback>SP</AvatarFallback>
                      </Avatar>
                      <CardContent className="p-0 flex-grow flex flex-col justify-center">
                        <p className="text-muted-foreground mb-4 italic">
                          "A flawless 50th anniversary for our parents. It was
                          an emotional and beautifully organized evening for our
                          whole family. Thank you!"
                        </p>
                        <p className="font-bold font-headline text-lg">
                          The Patel Family
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Anniversary Celebration
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>
      </main>
    </AppLayout>
  );
}
