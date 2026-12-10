import type { CSSProperties } from 'react';

const snowflakes = Array.from({ length: 48 }, (_, index) => ({
  left: `${(index * 37 + 7) % 100}%`,
  delay: `-${(index * 0.47) % 12}s`,
  duration: `${12 + ((index * 1.17) % 9)}s`,
  size: `${0.42 + ((index * 0.11) % 0.34)}rem`,
  drift: `${((index % 7) - 3) * 22}px`,
}));

export const ChristmasSnow = () => (
  <div className="christmas-snow" aria-hidden="true">
    {snowflakes.map((flake, index) => (
      <span
        key={index}
        className="christmas-snow__flake"
        style={{
          '--christmas-snow-left': flake.left,
          '--christmas-snow-delay': flake.delay,
          '--christmas-snow-duration': flake.duration,
          '--christmas-snow-size': flake.size,
          '--christmas-snow-drift': flake.drift,
        } as CSSProperties}
      >
        {index % 4 === 0 ? '❄' : index % 3 === 0 ? '✦' : '•'}
      </span>
    ))}
  </div>
);
