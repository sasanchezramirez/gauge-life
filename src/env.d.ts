/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly URL_CDN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
