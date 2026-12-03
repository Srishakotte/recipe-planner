/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Deployed backend origin, e.g. https://recipe-planner-api.onrender.com (unset locally) */
  readonly VITE_API_URL?: string;
}
