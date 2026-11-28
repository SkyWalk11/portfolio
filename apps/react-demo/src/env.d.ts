declare module '*.css?inline' {
  const css: string;
  export default css;
}

declare global {
  const __VITE_VERSION__: string;
  const __LIBS__: Record<string, string>;
  const __SOURCE_URL__: string;

  namespace JSX {
    interface IntrinsicElements {
      'pf-demo-bar': { stack?: string; version?: string; home?: string };
    }
  }
}
export {};
