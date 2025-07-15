"use client";

import { useState } from "react";
import type { Event } from "../lib/types";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { useToast } from "../hooks/use-toast";
import { User, CreditCard, PartyPopper, CalendarCheck } from "lucide-react";
import { Textarea } from "./ui/textarea";

interface BookingModalProps {
  event: Event;
}

export function BookingModal({ event }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleNext = () => setStep((prev) => prev + 1);
  const handleBack = () => setStep((prev) => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit the inquiry
    handleNext();
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Reset state on close
      setTimeout(() => {
        setStep(1);
        setName("");
        setEmail("");
        setDetails("");
      }, 300);
    }
  };

  const handleBookingComplete = () => {
    toast({
      title: "Inquiry Sent!",
      description: `We've received your inquiry for ${event.name} and will be in touch shortly.`,
    });
    handleOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Book Service</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Inquire About: {event.name}</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          {step === 1 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                <div className="flex items-center gap-2 p-2 rounded-full bg-primary/20 text-primary">
                  <User className="w-5 h-5" />
                </div>
                <div className="h-px w-full bg-border" />
                <div className="flex items-center gap-2 p-2 rounded-full bg-muted">
                  <CalendarCheck className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-lg font-medium text-center">
                Step 1: Your Details
              </h3>
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane.doe@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="details">Event Details</Label>
                <Textarea
                  id="details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your event (e.g., expected date, number of guests, specific requests)."
                  required
                />
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={!name || !email || !details}
                >
                  Submit Inquiry
                </Button>
              </DialogFooter>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <PartyPopper className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-xl font-medium">
                Thank You for Your Inquiry!
              </h3>
              <p className="text-muted-foreground">
                Thank you, {name}! We have received your details for planning{" "}
                {event.name}. Our team will review your request and get back to
                you at {email} within 24 hours to schedule a consultation.
              </p>
            </div>
          )}
        </div>
        {step === 2 && (
          <DialogFooter>
            <DialogClose asChild>
              <Button onClick={handleBookingComplete}>Done</Button>
            </DialogClose>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
