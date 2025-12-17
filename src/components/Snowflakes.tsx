'use client';

import { useEffect, useState } from 'react';

const SNOWFLAKE_CHARS = ['❄', '❅', '❆', '✦', '✧'];

interface SnowflakeData {
  id: number;
  char: string;
  left: number;
  duration: number;
  delay: number;
  size: number;
}

export function Snowflakes() {
  const [snowflakes, setSnowflakes] = useState<SnowflakeData[]>([]);

  useEffect(() => {
    const flakes: SnowflakeData[] = [];
    for (let i = 0; i < 25; i++) {
      flakes.push({
        id: i,
        char: SNOWFLAKE_CHARS[Math.floor(Math.random() * SNOWFLAKE_CHARS.length)],
        left: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 15,
        size: Math.random() * 1 + 0.8,
      });
    }
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
            fontSize: `${flake.size}rem`,
          }}
        >
          {flake.char}
        </div>
      ))}
    </div>
  );
}
