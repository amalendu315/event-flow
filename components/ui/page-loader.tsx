"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Progress } from "./progress";

export function PageLoader() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let completeTimer: NodeJS.Timeout;

    setIsVisible(true);
    setProgress(0);

    // Simulate loading progress
    timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(timer);
          return 90;
        }
        return prev + 20;
      });
    }, 100);

    // On new pathname, complete the loading
    const handleComplete = () => {
      clearInterval(timer);
      setProgress(100);
      completeTimer = setTimeout(() => {
        setIsVisible(false);
      }, 300);
    };

    handleComplete();

    return () => {
      clearInterval(timer);
      clearTimeout(completeTimer);
    };
  }, [pathname]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 w-full h-1 z-50">
      <Progress value={progress} className="h-1 bg-secondary" />
    </div>
  );
}
