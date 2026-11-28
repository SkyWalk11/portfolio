// Request path, animated on scroll with the Web Animations API (no animation library).
const steps = [
  ['fetch()', 'iframe / page'],
  ['Service Worker', 'sw.js intercepts'],
  ['Host page', 'postMessage'],
  ['php-wasm', 'Web Worker'],
  ['Laravel router', 'public/index.php'],
  ['Eloquent', 'models'],
  ['SQLite', 'in-memory file'],
] as const;
const W = 130;
const GAP = 26;
const NS = 'http://www.w3.org/2000/svg';

export function drawInfographic(svg: SVGSVGElement) {
  const width = steps.length * W + (steps.length - 1) * GAP;
  svg.setAttribute('viewBox', `0 0 ${width} 96`);
  svg.setAttribute('aria-label', steps.map((s) => s[0]).join(' → '));
  svg.innerHTML = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" class="flow-arrowhead"/></marker></defs>`;
  const groups = steps.map(([label, sub], i) => {
    const x = i * (W + GAP);
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = `<rect x="${x}" y="16" width="${W}" height="62" rx="10" class="flow-box"/>
      <text x="${x + W / 2}" y="44" text-anchor="middle" class="flow-label">${label}</text>
      <text x="${x + W / 2}" y="63" text-anchor="middle" class="flow-sub">${sub}</text>
      ${i < steps.length - 1 ? `<path d="M${x + W + 4} 47 H${x + W + GAP - 6}" class="flow-arrow" marker-end="url(#arrow)"/>` : ''}`;
    svg.append(g);
    return g;
  });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const g of groups) g.style.opacity = '0';
  new IntersectionObserver(
    ([entry], obs) => {
      if (!entry?.isIntersecting) return;
      obs.disconnect();
      groups.forEach((g, i) =>
        g.animate(
          [
            { opacity: 0, transform: 'translateY(12px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 400, delay: i * 180, fill: 'forwards', easing: 'ease-out' },
        ),
      );
    },
    { threshold: 0.6 },
  ).observe(svg);
}
