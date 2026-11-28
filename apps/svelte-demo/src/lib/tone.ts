import type { EventType } from './feed.ts';

/** Badge tone per event type — one map for the dashboard, the log and the widget. */
export const TONE: Record<EventType, string> = {
  pageview: 'info',
  signup: 'violet',
  purchase: 'success',
  error: 'danger',
};
