"use client";

import { useState, useEffect } from "react";

interface CountdownTimerProps {
  targetDate: string;
}

const calculateTimeLeft = (targetDate: string) => {
  const difference = +new Date(targetDate) - +new Date();
  let timeLeft = {
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return timeLeft;
};

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = Object.entries(timeLeft).map(([interval, value]) => {
    if (value < 0) return null;
    return (
      <div key={interval} className="flex flex-col items-center">
        <span className="text-2xl font-bold tabular-nums text-primary">
          {String(value).padStart(2, "0")}
        </span>
        <span className="text-xs uppercase text-muted-foreground">
          {interval}
        </span>
      </div>
    );
  });

  return (
    <div className="p-4 rounded-lg bg-muted/50">
      <h4 className="text-center text-sm font-medium mb-2 text-muted-foreground">
        Offer ends in:
      </h4>
      <div className="flex justify-around">
        {timerComponents.length ? timerComponents : <span>Offer Expired!</span>}
      </div>
    </div>
  );
}
