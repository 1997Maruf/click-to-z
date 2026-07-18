import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  initialHours?: number;
  label?: string;
}

export default function CountdownTimer({ initialHours = 48, label = 'HURRY UP! PROMOTION WILL EXPIRE IN' }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(initialHours * 3600);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) return initialHours * 3600; // Reset or keep at 0
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [initialHours]);

  const days = Math.floor(timeLeft / (3600 * 24));
  const hours = Math.floor((timeLeft % (3600 * 24)) / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatNumber = (num: number) => String(num).padStart(2, '0');

  return (
    <div className="flex flex-col gap-2">
      <span className="text-[11px] tracking-wider font-bold text-gray-400 uppercase">{label}</span>
      <div className="flex gap-2">
        <div className="flex flex-col items-center justify-center bg-gray-100 rounded-lg p-2 min-w-[50px] shadow-sm">
          <span className="text-lg font-bold font-mono text-[#1a1a1a]">{formatNumber(days)}</span>
          <span className="text-[9px] text-gray-500 font-medium uppercase">DAYS</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-gray-100 rounded-lg p-2 min-w-[50px] shadow-sm">
          <span className="text-lg font-bold font-mono text-[#1a1a1a]">{formatNumber(hours)}</span>
          <span className="text-[9px] text-gray-500 font-medium uppercase">HRS</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-gray-100 rounded-lg p-2 min-w-[50px] shadow-sm">
          <span className="text-lg font-bold font-mono text-[#1a1a1a]">{formatNumber(minutes)}</span>
          <span className="text-[9px] text-gray-500 font-medium uppercase">MINS</span>
        </div>
        <div className="flex flex-col items-center justify-center bg-gray-100 rounded-lg p-2 min-w-[50px] shadow-sm">
          <span className="text-lg font-bold font-mono text-red-600 animate-pulse">{formatNumber(seconds)}</span>
          <span className="text-[9px] text-gray-500 font-medium uppercase">SECS</span>
        </div>
      </div>
    </div>
  );
}
