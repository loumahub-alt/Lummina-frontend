import type { CSSProperties } from 'react';
import { useChristmasTheme } from './ChristmasTheme';

const loadingSnowflakes = Array.from({ length: 30 }, (_, index) => ({
  left: `${(index * 43 + 3) % 100}%`,
  delay: `-${(index * 0.41) % 10}s`,
  duration: `${11 + ((index * 0.83) % 8)}s`,
  size: `${0.38 + ((index * 0.07) % 0.28)}rem`,
  drift: `${((index % 7) - 3) * 20}px`,
}));

export const ChristmasLoadingDecorations = () => {
  const { enabled } = useChristmasTheme();

  if (!enabled) return null;

  return (
    <div className="christmas-loading-decorations" aria-hidden="true">
      <div className="christmas-loading-decorations__greeting">
        <span>Season&apos;s Greetings</span>
      </div>
      <div className="christmas-loading-decorations__lights">
        {['gold', 'champagne', 'green', 'gold', 'champagne', 'green', 'gold', 'champagne'].map((colour, index) => (
          <span key={`${colour}-${index}`} className={`christmas-loading-decorations__bulb christmas-loading-decorations__bulb--${colour}`} />
        ))}
      </div>
      <div className="christmas-loading-decorations__snow">
        {loadingSnowflakes.map((flake, index) => (
          <span
            key={index}
            className="christmas-loading-decorations__flake"
            style={{
              '--christmas-loading-left': flake.left,
              '--christmas-loading-delay': flake.delay,
              '--christmas-loading-duration': flake.duration,
              '--christmas-loading-size': flake.size,
              '--christmas-loading-drift': flake.drift,
            } as CSSProperties}
          >
            {index % 4 === 0 ? '❄' : index % 3 === 0 ? '✦' : '•'}
          </span>
        ))}
      </div>
      <span className="christmas-loading-decorations__sparkle christmas-loading-decorations__sparkle--left">✦</span>
      <span className="christmas-loading-decorations__sparkle christmas-loading-decorations__sparkle--right">✦</span>
    </div>
  );
};
