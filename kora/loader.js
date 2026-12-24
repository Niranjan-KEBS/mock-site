"use strict";(()=>{var E=t=>{if(typeof t!="string")return;let n=t.replace(/\s+/g," ").trim().slice(0,120);return n===""?void 0:n},D=(t,n)=>{if(!(typeof t!="string"||t.trim()===""))try{let e=new URL(t.trim(),n);return e.protocol==="https:"||e.protocol==="http:"?e.pathname.slice(0,200):void 0}catch{return}};function w(t,n){if(typeof t!="object"||t===null)return{};let e=t,o={},a=D(e.page,n),l=E(e.title),d=E(e.section);return a!==void 0&&(o.page=a),l!==void 0&&(o.title=l),d!==void 0&&(o.section=d),o}function h(t,n){if(typeof t!="string"||t.trim()==="")return null;try{let e=new URL(t.trim(),n);return e.protocol==="https:"||e.protocol==="http:"?e.href:null}catch{return null}}var W="/demo/";function K({script:t,windowConfig:n,baseUrl:e,version:o}){let a=r=>t?.dataset[r]??void 0,l=r=>a(r)??n?.[r],d=h(l("widgetUrl"),e);if(d===null&&t?.src){let r=h("widget.js",t.src);if(r!==null){let s=new URL(r);s.searchParams.set("v",o),d=s.href}}let m=h(l("demoUrl"),e)??new URL(W,e).href,p=t?.dataset.autoMount,i=p!==void 0?p!=="false":n?.autoMount!==!1;return{widgetUrl:d,demoUrl:m,autoMount:i}}function f(t,n={},...e){let o=document.createElement(t);for(let[a,l]of Object.entries(n))l===void 0||l===!1||o.setAttribute(a,l===!0?"":l);return o.append(...e),o}var M="http://www.w3.org/2000/svg";function I(t,n=20){let e=document.createElementNS(M,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("width",String(n)),e.setAttribute("height",String(n)),e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false");let o=document.createElementNS(M,"path");return o.setAttribute("d",t.d),t.fill?o.setAttribute("fill","currentColor"):(o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","2"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round")),e.append(o),e}function U(t,n){if("adoptedStyleSheets"in t&&typeof CSSStyleSheet=="function")try{let e=new CSSStyleSheet;e.replaceSync(n),t.adoptedStyleSheets=[...t.adoptedStyleSheets,e];return}catch{}t.append(f("style",{},n))}var g={askLabel:"Ask Kora",askHint:"about KEBS.AI",bookDemo:"Book a demo",opening:"Opening…",unavailable:"Kora is unavailable right now. You can still book a demo and our team will help.",retry:"Try again",dialogLabel:"Kora, the KEBS.AI assistant",title:"Kora",badge:"AI assistant",close:"Close chat",greeting:"Hi, I'm Kora, an AI assistant for KEBS.AI. Ask me about the platform, or I can help you book a demo.",demoMode:"Demo mode: the Kora backend is not connected yet, so replies are placeholders.",composerLabel:"Message Kora",composerPlaceholder:"Ask about KEBS.AI…",send:"Send",stop:"Stop",notice:"Kora is an AI assistant and can make mistakes. Check important details with our team.",visitorSaid:"You said:",koraSaid:"Kora said:",replying:"Kora is replying",stopped:"Stopped.",replyFailed:"I can't answer right now. Please book a demo and our team will help.",chipsLabel:"Suggested questions",chips:["What does KEBS.AI do?","Tell me about timesheets","How do I book a demo?"]};var R={spark:{d:"M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z",fill:!0},close:{d:"M6 6l12 12M18 6L6 18",fill:!1},send:{d:"M12 19V5M5 12l7-7 7 7",fill:!1},stop:{d:"M7 7h10v10H7z",fill:!0}};function O(t,n,e){let o=f("div",{class:"bar"});t.append(o);let a="idle",l=!1,d=null,m=()=>f("a",{class:"demo",href:n.demoUrl},g.bookDemo),p=()=>{if(o.replaceChildren(),o.classList.toggle("failed",a==="failed"),a==="failed"){let s=f("button",{class:"retry",type:"button"},g.retry);s.addEventListener("click",e.onOpen),o.append(f("p",{class:"msg",role:"status"},g.unavailable),s,m()),d=s;return}let i=f("button",{class:"ask",type:"button","aria-haspopup":"dialog","aria-disabled":a==="loading"?"true":void 0},I(R.spark),f("span",{},a==="loading"?g.opening:g.askLabel),...a==="loading"?[]:[f("span",{class:"hint"},g.askHint)]);i.addEventListener("click",()=>{a==="idle"&&e.onOpen()});let r=()=>{l||(l=!0,e.onIntent())};i.addEventListener("pointerenter",r),i.addEventListener("focus",r),o.append(i,m()),d=i};return p(),{setState(i){if(i===a)return;let r=t.activeElement,s=!!r&&o.contains(r);a=i,p(),s&&d?.focus()},show(){o.hidden=!1},hide(){o.hidden=!0},focus(){d?.focus()}}}var _=`
  --kora-primary: #0d7a6e;
  --kora-primary-hover: #0a6158;
  --kora-primary-pressed: #0a4c45;
  --kora-tint: #eefaf8;
  --kora-tint-strong: #d3f2ed;
  --kora-ink: #14201f;
  --kora-muted: #4b5a58;
  --kora-surface: #ffffff;
  --kora-surface-alt: #f3f6f5;
  --kora-border: #d5e0de;
  --kora-focus: #0a4c45;
  --kora-danger: #b42318;
  --kora-font: 'Inter', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --kora-shadow: 0 12px 40px rgba(8, 57, 53, 0.18), 0 2px 8px rgba(8, 57, 53, 0.1);
`;var T=`
  :host {
    all: initial;
    ${_}
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 2147483000;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    pointer-events: none;
    font-family: var(--kora-font);
    font-size: 15px;
    line-height: 1.4;
    color: var(--kora-ink);
  }
  *, *::before, *::after { box-sizing: border-box; }
  [hidden] { display: none !important; }
  button, a { font: inherit; }
  .bar {
    all: initial;
    box-sizing: border-box;
    font-family: var(--kora-font);
    font-size: 15px;
    line-height: 1.4;
    color: var(--kora-ink);
  }
  .bar {
    pointer-events: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 12px calc(16px + env(safe-area-inset-bottom, 0px));
    padding: 6px;
    background: var(--kora-surface);
    border: 1px solid var(--kora-border);
    border-radius: 999px;
    box-shadow: var(--kora-shadow);
  }
  .bar.failed {
    flex-wrap: wrap;
    max-width: min(560px, calc(100vw - 24px));
    padding: 12px 14px;
    border-radius: 16px;
  }
  .msg { margin: 0; flex: 1 1 240px; color: var(--kora-ink); }
  .ask, .retry, .demo {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    border: 0;
    border-radius: 999px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    white-space: nowrap;
  }
  .ask { gap: 10px; padding: 0 18px 0 14px; background: var(--kora-primary); color: #fff; }
  .ask:hover, .retry:hover { background: var(--kora-primary-hover); }
  .ask:active, .retry:active { background: var(--kora-primary-pressed); }
  .ask[aria-disabled='true'] { cursor: progress; background: var(--kora-primary-hover); }
  .hint { font-weight: 400; }
  .retry { padding: 0 16px; background: var(--kora-primary); color: #fff; }
  .demo { padding: 0 16px; background: var(--kora-tint); color: var(--kora-primary-pressed); }
  .demo:hover { background: var(--kora-tint-strong); }
  :focus-visible { outline: 2px solid var(--kora-focus); outline-offset: 2px; }
  @media (max-width: 480px) { .hint { display: none; } }
  @media (prefers-reduced-motion: no-preference) {
    .bar { animation: kora-in 0.18s ease-out; }
    @keyframes kora-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
  }
`;var B="kora-root",z=t=>import(t);function H(t){let{win:n,doc:e,script:o,version:a}=t;if(n.Kora)return;let l=t.importModule??z,d=K({script:o,windowConfig:n.KORA_CONFIG,baseUrl:e.baseURI,version:a}),m=w({page:n.location.pathname,title:e.title},e.baseURI),p=d.autoMount,i=null,r=null,s=null,k=null,b=0,N=c=>{if(b===0)return c;let u=new URL(c);return u.searchParams.set("retry",String(b)),u.href},S=()=>d.widgetUrl===null?Promise.reject(new Error("no widget URL")):(k??=l(N(d.widgetUrl)).catch(c=>{throw k=null,b+=1,c}),k),v=()=>{!s||!r||(s.close(),r.show(),r.focus())},y=async()=>{if(p=!0,e.readyState==="loading"){e.addEventListener("DOMContentLoaded",()=>{y()},{once:!0});return}A();let c=i,u=r,C=i?.shadowRoot;if(!(!c||!u||!C)){if(s){u.hide(),s.open();return}u.setState("loading");try{let P=await S();if(i!==c)return;s??=P.mount(C,{demoUrl:d.demoUrl,onClose:v,context:m}),u.setState("idle"),u.hide(),s.open()}catch{i===c&&u.setState("failed")}}};function A(){if(i||!e.body)return;let c=e.createElement(B),u=c.attachShadow({mode:"open"});U(u,T),r=O(u,d,{onOpen:()=>{y()},onIntent:()=>{S().catch(()=>{})}}),i=c,e.body.append(c)}let L=()=>{s?.destroy(),s=null,i?.remove(),i=null,r=null},x=()=>{if(e.readyState==="loading"){e.addEventListener("DOMContentLoaded",x,{once:!0});return}p?A():L()};n.Kora={version:a,open:()=>{y()},close:v,mount:()=>{p=!0,x()},destroy:()=>{p=!1,L()},setContext:c=>{m=w(c,e.baseURI),s?.setContext(m)}},x()}H({win:window,doc:document,script:document.currentScript instanceof HTMLScriptElement?document.currentScript:null,version:"0.1.0-b83ef145cd"});})();
