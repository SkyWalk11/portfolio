import { useCallback, useState, version } from 'react';
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { Board } from './BoardView';
import { CardDrawer } from './CardDrawer';
import { HowBuilt } from './HowBuilt';
import { Icon } from './icon';
import { Infographic } from './Infographic';
import { Shell, useRoute } from './Shell';
import { BoardProvider, useBoard } from './store';

const home = import.meta.env.BASE_URL.replace(/demo\/react\/$/, '');

function Topbar({ query, setQuery }: { query: string; setQuery: (q: string) => void }) {
  const { dispatch, persist } = useBoard();
  return (
    <>
      <form role="search" className="pf-search" onSubmit={(e) => e.preventDefault()}>
        <Icon name="search" />
        <label htmlFor="search" className="pf-sr-only">
          Filter cards
        </label>
        <input
          id="search"
          className="pf-input"
          placeholder="Filter cards…"
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
        />
      </form>
      <div className="pf-topbar__end">
        <span
          className={`pf-badge ${persist === 'unavailable' ? 'pf-badge--warning' : 'pf-badge--success'} persist`}
        >
          <span className="pf-dot" />
          {persist === 'loading'
            ? 'Loading…'
            : persist === 'saved'
              ? 'Saved in your browser'
              : 'Memory only'}
        </span>
        <button type="button" className="pf-btn" onClick={() => dispatch({ type: 'reset' })}>
          Reset board
        </button>
      </div>
    </>
  );
}

function Stats() {
  const { board } = useBoard();
  const count = (id: string) => board.columns.find((c) => c.id === id)?.cardIds.length ?? 0;
  const total = Object.keys(board.cards).length;
  const done = count('done');
  const pct = total ? Math.round((done / total) * 100) : 0;
  const stats = [
    { label: 'To do', value: count('todo'), icon: 'folder', tone: '' },
    { label: 'In progress', value: count('doing'), icon: 'clock', tone: 'pf-kpi--amber' },
    { label: 'Done', value: done, icon: 'check-square', tone: 'pf-kpi--green' },
  ];
  return (
    <section className="pf-kpis" aria-label="Board summary">
      {stats.map((s) => (
        <article key={s.label} className={`pf-card pf-kpi ${s.tone}`}>
          <span className="pf-kpi__icon">
            <Icon name={s.icon} />
          </span>
          <span className="pf-kpi__label">{s.label}</span>
          <strong className="pf-kpi__value">{s.value}</strong>
        </article>
      ))}
      <article className="pf-card pf-kpi pf-kpi--violet">
        <span className="pf-kpi__icon">
          <Icon name="trend" />
        </span>
        <span className="pf-kpi__label">Completion</span>
        <strong className="pf-kpi__value">{pct}%</strong>
        <div className="pf-kpi__foot">
          <div
            className="pf-progress kpi-progress"
            role="progressbar"
            aria-label="Cards done"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <span style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
        </div>
      </article>
    </section>
  );
}

function BoardPage({ query }: { query: string }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const close = useCallback(() => setOpenId(null), []);
  return (
    <>
      <div className="pf-page-head">
        <div>
          <h1>Website relaunch</h1>
          <p>
            Drag cards between columns (or focus a card, press <kbd>Space</kbd>, use the arrow keys,{' '}
            <kbd>Space</kbd> to drop). Click a card for details.
          </p>
        </div>
      </div>
      <Stats />
      <Board ui={{ query, onOpen: setOpenId }} />
      <CardDrawer cardId={openId} onClose={close} />
    </>
  );
}

function HowPage() {
  return (
    <>
      <div className="pf-page-head">
        <div>
          <h1>How it&apos;s built</h1>
          <p>React 18 + Vite, a pure reducer for state, IndexedDB for storage — no server.</p>
        </div>
      </div>
      <Infographic />
      <HowBuilt />
    </>
  );
}

function Routes() {
  const route = useRoute();
  const [query, setQuery] = useState('');
  return (
    <Shell topbar={<Topbar query={query} setQuery={setQuery} />}>
      {route === 'how' ? <HowPage /> : <BoardPage query={query} />}
    </Shell>
  );
}

export function App() {
  return (
    <>
      <pf-demo-bar stack="React + Vite (static)" version={version} home={home} />
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domAnimation} strict>
          <BoardProvider>
            <Routes />
          </BoardProvider>
        </LazyMotion>
      </MotionConfig>
    </>
  );
}
