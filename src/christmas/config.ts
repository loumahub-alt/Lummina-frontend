const CHRISTMAS_THEME_EXPIRES_AT = '2027-01-03T00:00:00+01:00';

const isTruthy = (value: unknown) => String(value ?? '').toLowerCase() === 'true';

export const isChristmasThemeEnabled = (now = Date.now()) => (
  isTruthy(import.meta.env.CHRISTMAS_THEME_ENABLED) &&
  now < new Date(CHRISTMAS_THEME_EXPIRES_AT).getTime()
);

export const christmasThemeExpiration = CHRISTMAS_THEME_EXPIRES_AT;
