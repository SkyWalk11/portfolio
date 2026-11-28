import { demos } from '@/content';
import { icons } from './brand-icons';
import { DemoArt } from './demo-art';
import { demoHref } from './href';
import { BrandIcon, Icon } from './icon';

/** Sample apps, each built with its own stack; the whole card links to the running demo. */
export function Demos() {
  return (
    <ul className="demo-grid">
      {demos.map((d, i) => {
        const icon = icons[d.icon];
        return (
          <li key={d.id} data-reveal style={{ ['--i' as string]: i }}>
            <a href={demoHref(d.href)} className="pf-card demo-card">
              <DemoArt art={d.art} />
              <span className="demo-card__body">
                <span className="demo-card__top">
                  <span className="demo-card__brand">
                    {icon && <BrandIcon path={icon.path} className="h-4 w-4" />}
                    {d.product}
                  </span>
                  <span
                    className={`pf-badge ${d.status === 'live' ? 'pf-badge--success' : 'pf-badge--warning'}`}
                  >
                    <span className="pf-dot" /> {d.status === 'live' ? 'Live demo' : 'Preview'}
                  </span>
                </span>
                <span className="demo-card__title">{d.title}</span>
                <span className="demo-card__summary">{d.summary}</span>
                <span className="demo-card__stack" aria-label="Built with">
                  {d.stack.map((s) => (
                    <span key={s} className="pf-badge">
                      {s}
                    </span>
                  ))}
                </span>
                <span className="demo-card__cta">
                  Open the demo <Icon name="arrow-right" />
                </span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
