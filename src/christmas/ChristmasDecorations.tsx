import { useChristmasTheme } from './ChristmasTheme';

type ChristmasDecorationsProps = {
  placement: 'hero' | 'footer';
};

const bulbs = ['gold', 'champagne', 'green', 'gold', 'champagne', 'green', 'gold'];

export const ChristmasDecorations = ({ placement }: ChristmasDecorationsProps) => {
  const { enabled } = useChristmasTheme();

  if (!enabled) return null;

  return (
    <div className={`christmas-decorations christmas-decorations--${placement}`} aria-hidden="true">
      <div className="christmas-garland">
        <span className="christmas-garland__line" />
        <span className="christmas-garland__greenery christmas-garland__greenery--one" />
        <span className="christmas-garland__greenery christmas-garland__greenery--two" />
        <div className="christmas-garland__bulbs">
          {bulbs.map((colour, index) => (
            <span key={`${colour}-${index}`} className={`christmas-garland__bulb christmas-garland__bulb--${colour}`} />
          ))}
        </div>
      </div>

      {placement === 'hero' ? (
        <>
          <span className="christmas-ornament christmas-ornament--hero-one"><span /></span>
          <span className="christmas-ornament christmas-ornament--hero-two"><span /></span>
          <span className="christmas-sparkle christmas-sparkle--hero">✦</span>
        </>
      ) : (
        <>
          <div className="christmas-evergreen" />
          <span className="christmas-ornament christmas-ornament--footer"><span /></span>
          <span className="christmas-sparkle christmas-sparkle--footer">✦</span>
        </>
      )}
    </div>
  );
};
