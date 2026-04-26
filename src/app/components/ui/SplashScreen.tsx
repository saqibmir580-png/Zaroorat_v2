import React, { useEffect, useState } from "react";
import { Progress } from "./progress";
import { Home as HomeIcon } from "lucide-react";
import { APP_COPY } from "../../../constants/messages";

export function SplashScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prevProgress) => {
        if (prevProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsFadingOut(true), 200);
          setTimeout(() => setIsVisible(false), 700);
          return 100;
        }
        return prevProgress + 2;
      });
    }, 25);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${isFadingOut ? 'opacity-0' : 'opacity-100'}`}>
      <div className="flex flex-col items-center gap-8 w-full max-w-[300px]">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <HomeIcon className="text-primary" size={32} />
          <span className="text-primary font-bold text-4xl tracking-tight">{APP_COPY.appName}</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full px-4">
          <Progress
            value={progress}
            className="h-[4px] bg-muted"
            style={{
              "--progress-indicator-bg": "var(--color-accent)"
            } as React.CSSProperties}
          />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        [data-slot="progress-indicator"] {
          background-color: var(--color-accent) !important;
        }
      `}} />
    </div>
  );
}
