import type { CSSProperties, PropsWithChildren } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { ChristmasAnnouncement } from './ChristmasAnnouncement';
import { ChristmasSnow } from './ChristmasSnow';
import { isChristmasThemeEnabled } from './config';
import './christmas.css';

type ChristmasThemeContextValue = {
  enabled: boolean;
  snowEnabled: boolean;
  toggleSnow: () => void;
};

const ChristmasThemeContext = createContext<ChristmasThemeContextValue>({
  enabled: false,
  snowEnabled: false,
  toggleSnow: () => undefined,
});

const getStoredSnowPreference = () => {
  if (typeof window === 'undefined') return true;

  try {
    return window.localStorage.getItem('lummina-christmas-snow') !== 'off';
  } catch {
    return true;
  }
};

export const useChristmasTheme = () => useContext(ChristmasThemeContext);

export const ChristmasTheme = ({ children }: PropsWithChildren) => {
  const enabled = isChristmasThemeEnabled();
  const [snowEnabled, setSnowEnabled] = useState(getStoredSnowPreference);

  const toggleSnow = () => {
    setSnowEnabled((current) => !current);
  };

  useEffect(() => {
    if (!enabled) return;

    try {
      window.localStorage.setItem('lummina-christmas-snow', snowEnabled ? 'on' : 'off');
    } catch {
      // Seasonal presentation should never fail because storage is unavailable.
    }
  }, [enabled, snowEnabled]);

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
    <ChristmasThemeContext.Provider value={{ enabled, snowEnabled, toggleSnow }}>
      <div
        className="christmas-theme-root"
        data-christmas-theme={enabled ? 'enabled' : 'disabled'}
        style={themeStyle}
      >
        {enabled && <ChristmasAnnouncement />}
        {enabled && snowEnabled && <ChristmasSnow />}
        {children}
      </div>
    </ChristmasThemeContext.Provider>
  );
};
