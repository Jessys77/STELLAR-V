/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_AI_MODE: "cloud" | "local";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
