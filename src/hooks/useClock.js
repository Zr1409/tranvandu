import { useEffect, useState } from 'react';

const TIME_ZONE = 'Asia/Ho_Chi_Minh';

function formatTime(hour12) {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit', hour12 }).format(
      new Date(),
    );
  } catch {
    return '';
  }
}

/** Current time in Ho Chi Minh City, refreshed every 15 seconds. */
export default function useClock(hour12 = false) {
  const [time, setTime] = useState(() => formatTime(hour12));
  useEffect(() => {
    setTime(formatTime(hour12));
    const id = setInterval(() => setTime(formatTime(hour12)), 15000);
    return () => clearInterval(id);
  }, [hour12]);
  return time;
}
