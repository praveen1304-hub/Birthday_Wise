import { useState, useEffect } from 'react';
import { BIRTHDAY_DATE_ISO } from '../data/birthdayMessages';

/**
 * Live countdown hook targeting 8 December 2026 (00:00:00 local time).
 * Automatically switches `isBirthday` to true when the target date arrives.
 */
export function useCountdown(targetIso = BIRTHDAY_DATE_ISO) {
  const computeRemaining = () => {
    const now = new Date();
    const target = new Date(targetIso);
    const forceBirthday =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('birthday') === 'true';

    const diff = target.getTime() - now.getTime();

    if (diff <= 0 || forceBirthday) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isBirthday: true,
        totalMs: 0,
      };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      days,
      hours,
      minutes,
      seconds,
      isBirthday: false,
      totalMs: diff,
    };
  };

  const [timeLeft, setTimeLeft] = useState(computeRemaining);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(computeRemaining());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetIso]);

  return timeLeft;
}
