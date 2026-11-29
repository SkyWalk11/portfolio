import type { ReactNode } from 'react';
import { experience, profile } from '@/content';
import { Demos } from '@/components/demos';
import { icons } from '@/components/brand-icons';
import { BrandIcon, Icon } from '@/components/icon';
import { GraphView } from '@/components/graph-view';
import { Reveal } from '@/components/reveal';
import { CompanyLogo } from '@/components/company-logos';
import { Skills } from '@/components/skills';
import { Spotlight } from '@/components/spotlight';
import { ThemeToggle } from '@/components/theme-toggle';

const nav = [
  ['Skills', '#skills'],
  ['Demos', '#demos'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
] as const;

const linkCls = 'text-primary underline-offset-4 hover:underline';

function Section(props: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={props.id}
      aria-labelledby={`${props.id}-title`}
      className="mx-auto max-w-6xl px-6 py-20"
    >
      <div className="section-head" data-reveal>
        <p className="eyebrow">{props.eyebrow}</p>
        <h2 id={`${props.id}-title`} className="text-3xl font-bold tracking-tight sm:text-4xl">
          {props.title}
        </h2>
        {props.lead && <p className="mt-3 max-w-2xl text-lg text-muted">{props.lead}</p>}
      </div>
      {props.children}
    </section>
  );
}

export default function Home() {
  // Capitals give "SW" for SkyWalk11 and "JD" for Jane Doe.
  const initials = (profile.name.match(/[A-Z]/g) ?? [profile.name[0] ?? '']).slice(0, 2).join('');
  const words = profile.name.split(' ');

  return (
    <>
      <Reveal />
      <Spotlight />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <header className="site-header">
        <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-3">
          <a href="#top" className="flex items-center gap-2 font-semibold text-text no-underline">
            <span className="pf-avatar">{initials}</span>
            <span>{profile.name}</span>
          </a>
          <ul className="ml-auto hidden gap-1 text-sm md:flex">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="ml-auto md:ml-0">
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-16 sm:pt-24 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="hero-in eyebrow" style={{ ['--i' as string]: 0 }}>
                <span className="pf-dot pulse" /> Available for backend &amp; full-stack work
              </p>
              <h1 className="mt-4 text-5xl font-extrabold tracking-tight sm:text-7xl">
                {words.map((w, i) => (
                  <span key={i}>
                    <span className="hero-word" style={{ ['--i' as string]: i + 1 }}>
                      {w}
                    </span>{' '}
                  </span>
                ))}
              </h1>
              <p
                className="hero-in mt-5 text-xl text-muted sm:text-2xl"
                style={{ ['--i' as string]: 3 }}
              >
                <span className="gradient-text font-semibold">{profile.role}</span>
              </p>
              <p className="hero-in mt-5 max-w-xl text-lg" style={{ ['--i' as string]: 4 }}>
                {profile.tagline}
              </p>
              <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ ['--i' as string]: 5 }}>
                <a href="#demos" className="pf-btn pf-btn--primary hero-btn">
                  See the live demos <Icon name="arrow-right" />
                </a>
                <a href="#contact" className="pf-btn hero-btn">
                  Get in touch
                </a>
              </div>
            </div>
            <GraphView />
          </div>
        </section>

        <Section
          id="skills"
          eyebrow="Skills"
          title="My tech stack"
          lead="Languages, frameworks, databases, infra and tools I work with. Hover a row to pause it; cards marked Live demo open a running app."
        >
          <Skills />
        </Section>

        <Section
          id="demos"
          eyebrow="Sample software"
          title="Four products, four stack combos"
          lead="Each project is a different kind of product that pairs a frontend with a real backend or database, all running in your browser. They go live one by one."
        >
          <Demos />
        </Section>

        <Section id="experience" eyebrow="Career" title="Experience">
          <ol className="timeline">
            {experience.map((e, i) => (
              <li key={`${e.company}-${e.start}`} data-reveal style={{ ['--i' as string]: i }}>
                <span className="timeline__dot" aria-hidden="true" />
                <div className="pf-card timeline__card">
                  <div className="timeline__head">
                    <CompanyLogo logo={e.logo} />
                    <div>
                      <p className="font-mono text-sm text-muted">
                        {e.start} – {e.end}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold">
                        {e.role} · {e.company}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-3 text-muted">{e.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's build something">
          <div className="pf-card contact-card" data-reveal>
            <p className="max-w-2xl text-lg">
              Open to backend and full-stack roles and freelance work. Email is the fastest way to
              reach me.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="pf-btn pf-btn--primary">
                <Icon name="message" /> {profile.email}
              </a>
              <a href={profile.github} className="pf-btn">
                <BrandIcon path={icons.github?.path ?? ''} className="h-4 w-4" /> GitHub
              </a>
              <a href={profile.facebook} className="pf-btn">
                <BrandIcon path={icons.facebook?.path ?? ''} className="h-4 w-4" /> Facebook
              </a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-8 text-sm text-muted">
          <p>Static site on GitHub Pages — no server, every demo runs in your browser.</p>
          <a href={profile.repoUrl} className={linkCls}>
            Source code
          </a>
        </div>
      </footer>
    </>
  );
}
