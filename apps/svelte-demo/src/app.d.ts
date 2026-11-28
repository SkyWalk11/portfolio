declare global {
  const __SVELTE_VERSION__: string;
  const __KIT_VERSION__: string;
  const __VITE_VERSION__: string;
  const __ADAPTER_VERSION__: string;
  const __SOURCE_URL__: string;
}

declare module 'svelte/elements' {
  interface SvelteHTMLElements {
    'pf-demo-bar': { stack?: string; version?: string; home?: string };
  }
}
export {};
