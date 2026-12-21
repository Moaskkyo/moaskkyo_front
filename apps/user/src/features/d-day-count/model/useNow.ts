import { useEffect, useState } from "react";

/** 1초마다 현재 시각(ms)을 다시 읽는다. */
export const useNow = () => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
};
