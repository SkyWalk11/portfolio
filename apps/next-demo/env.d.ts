import 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'pf-demo-bar': { stack?: string; version?: string; home?: string };
    }
  }
}
