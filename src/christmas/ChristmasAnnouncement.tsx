import { useChristmasTheme } from './ChristmasTheme';

export const ChristmasAnnouncement = () => {
  const { snowEnabled, toggleSnow } = useChristmasTheme();

  return (
    <aside className="christmas-announcement" aria-label="Christmas announcement">
      <div className="christmas-announcement__lights" aria-hidden="true" />
      <div className="christmas-announcement__inner">
        <p>
          Season&apos;s Greetings from Lummina Law Firm. Wishing you peace, joy and prosperity this Christmas.
        </p>
        <button
          type="button"
          aria-pressed={!snowEnabled}
          onClick={toggleSnow}
          className="christmas-announcement__control"
        >
          {snowEnabled ? 'Pause snow' : 'Enable snow'}
        </button>
      </div>
    </aside>
  );
};
