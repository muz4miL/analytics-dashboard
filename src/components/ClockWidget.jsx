import { useState, useEffect } from 'react';

export default function ClockWidget() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const dateString = now.toLocaleDateString([], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="p-4 transition-shadow bg-white rounded-lg shadow hover:shadow-lg">
      <h2 className="mb-2 text-xl font-semibold">Current Time</h2>
      <p className="font-mono text-3xl">{timeString}</p>
      <p className="text-gray-500">{dateString}</p>
    </div>
  );
}
