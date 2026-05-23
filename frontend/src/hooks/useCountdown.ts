'use client';

import { useEffect, useState } from 'react';

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Counts down from `initialSeconds` to zero. Pass 0 to pause/reset.
 */
export function useCountdown(initialSeconds: number) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (initialSeconds <= 0) {
      setSecondsLeft(0);
      return;
    }

    setSecondsLeft(initialSeconds);

    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [initialSeconds]);

  return {
    secondsLeft,
    formatted: formatTime(secondsLeft),
    isComplete: secondsLeft <= 0,
  };
}
