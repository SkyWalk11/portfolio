(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,89351,t=>{"use strict";let e="pf-theme",o="pf:theme";function n(){return function(){try{let t=localStorage.getItem(e);return"light"===t||"dark"===t?t:null}catch{return null}}()??"dark"}function r(t){document.documentElement.dataset.theme=t,window.dispatchEvent(new CustomEvent(o,{detail:t}))}let i=!1;async function a(t="/"){try{let e=await fetch(`${t}build-info.json`,{cache:"no-cache"});return e.ok?await e.json():null}catch{return null}}let s=`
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
`;class l extends HTMLElement{static observedAttributes=["stack","version","home"];#t=this.attachShadow({mode:"open"});#e=()=>this.#o();connectedCallback(){i||(i=!0,r(n()),window.addEventListener("storage",t=>{t.key===e&&r(n())})),this.#n(),window.addEventListener(o,this.#e),a(this.#r).then(t=>{let e=this.#t.querySelector(".build");e&&t&&(e.textContent=` \xb7 ${t.sha.slice(0,7)} \xb7 ${t.time.slice(0,10)}`),this.#i()})}disconnectedCallback(){window.removeEventListener(o,this.#e)}attributeChangedCallback(){this.isConnected&&this.#n()}get #r(){return this.getAttribute("home")??"/"}#n(){let t,o=this.getAttribute("stack")??"",i=this.getAttribute("version");this.#t.innerHTML=`<style>${s}</style>
      <nav aria-label="Demo">
        <a href="${encodeURI((t=this.#r,"localhost"===location.hostname&&/^310[1-9]$/.test(location.port)?"http://localhost:3100/":t))}">← Back to portfolio</a>
        <span class="badge" role="status"><span class="dot" aria-hidden="true"></span>
          <span>Running on: <strong></strong><span class="short-hide"> \xb7 in your browser</span><code class="build"></code></span></span>
        <button type="button"></button>
      </nav>`;let a=this.#t.querySelector("strong");a&&(a.textContent=i?`${o} ${i}`:o),this.#i(),this.#t.querySelector("button")?.addEventListener("click",()=>(function(t){try{localStorage.setItem(e,t)}catch{}r(t)})("dark"===n()?"light":"dark")),this.#o()}#i(){let t=this.#t.querySelector(".badge");t&&(t.title=(t.textContent??"").replace(/\s+/g," ").trim())}#o(){let t=this.#t.querySelector("button");if(!t)return;let e="dark"===n();t.textContent=e?"Light":"Dark",t.setAttribute("aria-label",`Switch to ${e?"light":"dark"} theme`)}}customElements.get("pf-demo-bar")||customElements.define("pf-demo-bar",l),t.s([],89351)}]);