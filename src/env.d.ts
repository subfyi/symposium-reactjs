/// <reference types="vite/client" />

interface ImportMetaEnv {
    readonly VITE_ENDPOINT: string;
    readonly VITE_HOME_URL: string;
    readonly VITE_ADMIN_URL: string;
    readonly VITE_APP_NAME: string;
    readonly VITE_APP_ID: string;
    readonly VITE_CLIENT_ID: string;
    readonly VITE_CLIENT_SECRET: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv
}
