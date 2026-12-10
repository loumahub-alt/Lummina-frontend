/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly CHRISTMAS_THEME_ENABLED?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
