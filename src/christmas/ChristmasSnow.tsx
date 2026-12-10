import type { CSSProperties } from 'react';

const snowflakes = Array.from({ length: 22 }, (_, index) => ({
  left: `${(index * 37 + 7) % 100}%`,
  delay: `${(index * 0.73) % 8}s`,
  duration: `${10 + ((index * 1.17) % 7)}s`,
  size: `${0.28 + ((index * 0.09) % 0.28)}rem`,
  drift: `${((index % 5) - 2) * 18}px`,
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
        {index % 3 === 0 ? '✦' : '•'}
      </span>
    ))}
  </div>
);
