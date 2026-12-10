import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const christmasThemeEnabled = process.env.CHRISTMAS_THEME_ENABLED ?? env.CHRISTMAS_THEME_ENABLED ?? 'false';

  return {
    plugins: [react()],
    define: {
      'import.meta.env.CHRISTMAS_THEME_ENABLED': JSON.stringify(christmasThemeEnabled),
    },
  };
});
