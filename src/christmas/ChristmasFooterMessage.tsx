import { useChristmasTheme } from './ChristmasTheme';

export const ChristmasFooterMessage = () => {
  const { enabled } = useChristmasTheme();

  if (!enabled) return null;

  return (
    <section className="christmas-footer-message" aria-label="Christmas message">
      <p className="christmas-footer-message__title">Merry Christmas &amp; Happy New Year!</p>
      <p className="christmas-footer-message__text">
        Thank you for trusting Lummina Law Firm. We look forward to building a brighter future together.
      </p>
    </section>
  );
};
