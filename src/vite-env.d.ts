/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SHEET_ENDPOINT?: string;
  readonly VITE_DISABLE_VISITS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
