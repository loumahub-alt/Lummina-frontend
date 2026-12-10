import type { CSSProperties, PropsWithChildren } from 'react';
import { createContext, useContext, useEffect } from 'react';
import { ChristmasAnnouncement } from './ChristmasAnnouncement';
import { ChristmasSnow } from './ChristmasSnow';
import { isChristmasThemeEnabled } from './config';
import './christmas.css';

type ChristmasThemeContextValue = {
  enabled: boolean;
};

const ChristmasThemeContext = createContext<ChristmasThemeContextValue>({
  enabled: false,
});

export const useChristmasTheme = () => useContext(ChristmasThemeContext);

export const ChristmasTheme = ({ children }: PropsWithChildren) => {
  const enabled = isChristmasThemeEnabled();

  useEffect(() => {
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon || !enabled) return undefined;

    const originalHref = favicon.getAttribute('href');
    const originalType = favicon.getAttribute('type');
    favicon.href = '/christmas-favicon.svg';
    favicon.type = 'image/svg+xml';

    return () => {
      if (originalHref) favicon.href = originalHref;
      if (originalType) favicon.type = originalType;
      else favicon.removeAttribute('type');
    };
  }, [enabled]);

  const themeStyle = {
    '--christmas-theme-active': enabled ? '1' : '0',
  } as CSSProperties;

  return (
    <ChristmasThemeContext.Provider value={{ enabled }}>
      <div
        className="christmas-theme-root"
        data-christmas-theme={enabled ? 'enabled' : 'disabled'}
        style={themeStyle}
      >
        {enabled && <ChristmasAnnouncement />}
        {enabled && <ChristmasSnow />}
        {children}
      </div>
    </ChristmasThemeContext.Provider>
  );
};
