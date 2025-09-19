/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";

export const CountDownTimer = ({ targetDate, days }) => {
  // Compute the target date only once on mount
  const [finalTargetDate] = useState(() => {
    if (targetDate) return targetDate;
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d;
  });

  const calculateTime = () => {
    const now = new Date();
    const difference = finalTargetDate - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return null;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, [finalTargetDate]);

  return (
    <div>
      {timeLeft ? (
        <h2>
          Ends in: {timeLeft.days}d : {timeLeft.hours}h : {timeLeft.minutes}m :{" "}
          {timeLeft.seconds}s
        </h2>
      ) : (
        <h2>Offer has ended!</h2>
      )}
    </div>
  );
};
