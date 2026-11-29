var e=`pf-theme`,t=`pf:theme`;function n(){try{let t=localStorage.getItem(e);return t===`light`||t===`dark`?t:null}catch{return null}}function r(){return n()??`dark`}function i(e){document.documentElement.dataset.theme=e,window.dispatchEvent(new CustomEvent(t,{detail:e}))}function a(t){try{localStorage.setItem(e,t)}catch{}i(t)}var o=!1;function s(){o||(o=!0,i(r()),window.addEventListener(`storage`,e=>{e.key===`pf-theme`&&i(r())}))}async function c(e=`/`){try{let t=await fetch(`${e}build-info.json`,{cache:`no-cache`});return t.ok?await t.json():null}catch{return null}}var l=`
:host { display: block; position: sticky; top: 0; z-index: 1000; font: 14px/1.4 var(--pf-font-sans);
  background: var(--pf-surface); color: var(--pf-text); border-bottom: 1px solid var(--pf-border); }
/* One fixed-height row at every width (the badge truncates instead of wrapping), so the height
   reserved in tokens.css before this element is defined is exact: no layout shift. */
nav { display: flex; align-items: center; gap: var(--pf-space-3); height: var(--pf-bar-height);
  padding: 0 var(--pf-space-4); white-space: nowrap; }
a { color: var(--pf-accent); text-decoration: none; font-weight: 600; flex: none; }
a:hover { text-decoration: underline; }
.badge { margin-inline-start: auto; display: inline-flex; align-items: center; gap: var(--pf-space-2);
  color: var(--pf-muted); font-size: 13px; min-width: 0; }
.badge > span:last-child { overflow: hidden; text-overflow: ellipsis; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pf-ok); flex: none; }
code { font-family: var(--pf-font-mono); font-size: 12px; }
button { font: inherit; color: inherit; background: transparent; border: 1px solid var(--pf-border);
  border-radius: var(--pf-radius-sm); padding: 2px 10px; cursor: pointer; flex: none; }
a:focus-visible, button:focus-visible { outline: 2px solid var(--pf-accent); outline-offset: 2px; }
@media (max-width: 480px) { .short-hide { display: none; } }
`,u=e=>location.hostname===`localhost`&&/^310[1-9]$/.test(location.port)?`http://localhost:3100/`:e,d=class extends HTMLElement{static observedAttributes=[`stack`,`version`,`home`];#e=this.attachShadow({mode:`open`});#t=()=>this.#a();connectedCallback(){s(),this.#r(),window.addEventListener(t,this.#t),c(this.#n).then(e=>{let t=this.#e.querySelector(`.build`);t&&e&&(t.textContent=` · ${e.sha.slice(0,7)} · ${e.time.slice(0,10)}`),this.#i()})}disconnectedCallback(){window.removeEventListener(t,this.#t)}attributeChangedCallback(){this.isConnected&&this.#r()}get#n(){return this.getAttribute(`home`)??`/`}#r(){let e=this.getAttribute(`stack`)??``,t=this.getAttribute(`version`);this.#e.innerHTML=`<style>${l}</style>
      <nav aria-label="Demo">
        <a href="${encodeURI(u(this.#n))}">← Back to portfolio</a>
        <span class="badge" role="status"><span class="dot" aria-hidden="true"></span>
          <span>Running on: <strong></strong><span class="short-hide"> · in your browser</span><code class="build"></code></span></span>
        <button type="button"></button>
      </nav>`;let n=this.#e.querySelector(`strong`);n&&(n.textContent=t?`${e} ${t}`:e),this.#i(),this.#e.querySelector(`button`)?.addEventListener(`click`,()=>a(r()===`dark`?`light`:`dark`)),this.#a()}#i(){let e=this.#e.querySelector(`.badge`);e&&(e.title=(e.textContent??``).replace(/\s+/g,` `).trim())}#a(){let e=this.#e.querySelector(`button`);if(!e)return;let t=r()===`dark`;e.textContent=t?`Light`:`Dark`,e.setAttribute(`aria-label`,`Switch to ${t?`light`:`dark`} theme`)}};customElements.get(`pf-demo-bar`)||customElements.define(`pf-demo-bar`,d);