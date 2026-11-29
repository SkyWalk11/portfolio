import { demos, type Demo } from '@/content';
import { Fragment } from 'react';
import { icons } from './brand-icons';
import { DemoArt } from './demo-art';
import { demoHref } from './href';
import { BrandIcon, Icon } from './icon';

/** The stack combo, front to back, joined by a link that carries a moving dot. */
function Combo({ combo }: { combo: Demo['combo'] }) {
  return (
    <span className="demo-combo" aria-label={`Combo: ${combo.map((c) => c.name).join(' + ')}`}>
      {combo.map((c, i) => {
        const icon = icons[c.icon];
        return (
          <Fragment key={c.name}>
            {i > 0 && <span className="demo-combo__link" aria-hidden="true" />}
            <span className="demo-combo__part">
              {icon && <BrandIcon path={icon.path} className="h-4 w-4" />}
              {c.name}
            </span>
          </Fragment>
        );
      })}
    </span>
  );
}

/** Sample products, each a different type built on a different stack combo. A card links to its
 * app once it is live; until then it shows what is being built. */
export function Demos() {
  return (
    <ul className="demo-grid">
      {demos.map((d, i) => {
        const live = d.status === 'live';
        const body = (
          <>
            <DemoArt art={d.art} />
            <span className="demo-card__body">
              <span className="demo-card__top">
                <span className="demo-card__brand">
                  {d.product} <span aria-hidden="true">·</span> {d.type}
                </span>
                <span className={`pf-badge ${live ? 'pf-badge--success' : 'pf-badge--info'}`}>
                  <span className="pf-dot" /> {live ? 'Live demo' : 'In progress'}
                </span>
              </span>
              <span className="demo-card__title">{d.title}</span>
              <Combo combo={d.combo} />
              <span className="demo-card__summary">{d.summary}</span>
              <span className="demo-card__stack" aria-label="Built with">
                {d.stack.map((s) => (
                  <span key={s} className="pf-badge">
                    {s}
                  </span>
                ))}
              </span>
              <span className="demo-card__cta">
                {live ? (
                  <>
                    Open the demo <Icon name="arrow-right" />
                  </>
                ) : (
                  <>
                    <Icon name="clock" /> Being built, opens here when it ships
                  </>
                )}
              </span>
            </span>
          </>
        );
        return (
          <li key={d.id} data-reveal style={{ ['--i' as string]: i }}>
            {live ? (
              <a href={demoHref(d.href)} className="pf-card demo-card">
                {body}
              </a>
            ) : (
              <div className="pf-card demo-card is-building">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
