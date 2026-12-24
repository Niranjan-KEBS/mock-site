function fe(o,e){if(typeof o!="string"||o.trim()==="")return null;try{let t=new URL(o.trim(),e);return t.protocol==="https:"||t.protocol==="http:"?t.href:null}catch{return null}}var B=globalThis,D=B.ShadowRoot&&(B.ShadyCSS===void 0||B.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,se=Symbol(),ge=new WeakMap,R=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==se)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(D&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=ge.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ge.set(t,e))}return e}toString(){return this.cssText}},K=o=>new R(typeof o=="string"?o:o+"",void 0,se),oe=(o,...e)=>{let t=o.length===1?o[0]:e.reduce((s,r,i)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[i+1],o[0]);return new R(t,o,se)},$e=(o,e)=>{if(D)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=B.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,o.appendChild(s)}},re=D?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return K(t)})(o):o;var{is:ze,defineProperty:Ve,getOwnPropertyDescriptor:qe,getOwnPropertyNames:We,getOwnPropertySymbols:Ye,getPrototypeOf:Fe}=Object,j=globalThis,ye=j.trustedTypes,Ge=ye?ye.emptyScript:"",Je=j.reactiveElementPolyfillSupport,U=(o,e)=>o,ie={toAttribute(o,e){switch(e){case Boolean:o=o?Ge:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ve=(o,e)=>!ze(o,e),be={attribute:!0,type:String,converter:ie,reflect:!1,useDefault:!1,hasChanged:ve};Symbol.metadata??=Symbol("metadata"),j.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=be){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&Ve(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:i}=qe(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:r,set(n){let d=r?.call(this);i?.call(this,n),this.requestUpdate(e,d,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??be}static _$Ei(){if(this.hasOwnProperty(U("elementProperties")))return;let e=Fe(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(U("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(U("properties"))){let t=this.properties,s=[...We(t),...Ye(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(re(r))}else e!==void 0&&t.push(re(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $e(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let i=(s.converter?.toAttribute!==void 0?s.converter:ie).toAttribute(t,s.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let i=s.getPropertyOptions(r),n=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:ie;this._$Em=r;let d=n.fromAttribute(t,i.type);this[r]=d??this._$Ej?.get(r)??d,this._$Em=null}}requestUpdate(e,t,s,r=!1,i){if(e!==void 0){let n=this.constructor;if(r===!1&&(i=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??ve)(i,t)||s.useDefault&&s.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:i},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),i!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,i]of this._$Ep)this[r]=i;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,i]of s){let{wrapped:n}=i,d=this[r];n!==!0||this._$AL.has(r)||d===void 0||this.C(r,void 0,i,d)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[U("elementProperties")]=new Map,v[U("finalized")]=new Map,Je?.({ReactiveElement:v}),(j.reactiveElementVersions??=[]).push("2.1.2");var ae=globalThis,xe=o=>o,z=ae.trustedTypes,_e=z?z.createPolicy("lit-html",{createHTML:o=>o}):void 0,le="$lit$",x=`lit$${Math.random().toFixed(9).slice(2)}$`,de="?"+x,Qe=`<${de}>`,S=document,O=()=>S.createComment(""),L=o=>o===null||typeof o!="object"&&typeof o!="function",he=Array.isArray,Ce=o=>he(o)||typeof o?.[Symbol.iterator]=="function",ne=`[ 	
\f\r]`,H=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ae=/-->/g,ke=/>/g,k=RegExp(`>|${ne}(?:([^\\s"'>=/]+)(${ne}*=${ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),we=/'/g,Se=/"/g,Te=/^(?:script|style|textarea|title)$/i,pe=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),y=pe(1),ct=pe(2),ut=pe(3),$=Symbol.for("lit-noChange"),m=Symbol.for("lit-nothing"),Ee=new WeakMap,w=S.createTreeWalker(S,129);function Pe(o,e){if(!he(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return _e!==void 0?_e.createHTML(e):e}var Me=(o,e)=>{let t=o.length-1,s=[],r,i=e===2?"<svg>":e===3?"<math>":"",n=H;for(let d=0;d<t;d++){let a=o[d],p,f,l=-1,c=0;for(;c<a.length&&(n.lastIndex=c,f=n.exec(a),f!==null);)c=n.lastIndex,n===H?f[1]==="!--"?n=Ae:f[1]!==void 0?n=ke:f[2]!==void 0?(Te.test(f[2])&&(r=RegExp("</"+f[2],"g")),n=k):f[3]!==void 0&&(n=k):n===k?f[0]===">"?(n=r??H,l=-1):f[1]===void 0?l=-2:(l=n.lastIndex-f[2].length,p=f[1],n=f[3]===void 0?k:f[3]==='"'?Se:we):n===Se||n===we?n=k:n===Ae||n===ke?n=H:(n=k,r=void 0);let h=n===k&&o[d+1].startsWith("/>")?" ":"";i+=n===H?a+Qe:l>=0?(s.push(p),a.slice(0,l)+le+a.slice(l)+x+h):a+x+(l===-2?d:h)}return[Pe(o,i+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},N=class o{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let i=0,n=0,d=e.length-1,a=this.parts,[p,f]=Me(e,t);if(this.el=o.createElement(p,s),w.currentNode=this.el.content,t===2||t===3){let l=this.el.content.firstChild;l.replaceWith(...l.childNodes)}for(;(r=w.nextNode())!==null&&a.length<d;){if(r.nodeType===1){if(r.hasAttributes())for(let l of r.getAttributeNames())if(l.endsWith(le)){let c=f[n++],h=r.getAttribute(l).split(x),g=/([.?@])?(.*)/.exec(c);a.push({type:1,index:i,name:g[2],strings:h,ctor:g[1]==="."?q:g[1]==="?"?W:g[1]==="@"?Y:C}),r.removeAttribute(l)}else l.startsWith(x)&&(a.push({type:6,index:i}),r.removeAttribute(l));if(Te.test(r.tagName)){let l=r.textContent.split(x),c=l.length-1;if(c>0){r.textContent=z?z.emptyScript:"";for(let h=0;h<c;h++)r.append(l[h],O()),w.nextNode(),a.push({type:2,index:++i});r.append(l[c],O())}}}else if(r.nodeType===8)if(r.data===de)a.push({type:2,index:i});else{let l=-1;for(;(l=r.data.indexOf(x,l+1))!==-1;)a.push({type:7,index:i}),l+=x.length-1}i++}}static createElement(e,t){let s=S.createElement("template");return s.innerHTML=e,s}};function E(o,e,t=o,s){if(e===$)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,i=L(e)?void 0:e._$litDirective$;return r?.constructor!==i&&(r?._$AO?.(!1),i===void 0?r=void 0:(r=new i(o),r._$AT(o,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=E(o,r._$AS(o,e.values),r,s)),e}var V=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??S).importNode(t,!0);w.currentNode=r;let i=w.nextNode(),n=0,d=0,a=s[0];for(;a!==void 0;){if(n===a.index){let p;a.type===2?p=new T(i,i.nextSibling,this,e):a.type===1?p=new a.ctor(i,a.name,a.strings,this,e):a.type===6&&(p=new F(i,this,e)),this._$AV.push(p),a=s[++d]}n!==a?.index&&(i=w.nextNode(),n++)}return w.currentNode=S,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},T=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=m,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=E(this,e,t),L(e)?e===m||e==null||e===""?(this._$AH!==m&&this._$AR(),this._$AH=m):e!==this._$AH&&e!==$&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Ce(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==m&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=N.createElement(Pe(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let i=new V(r,this),n=i.u(this.options);i.p(t),this.T(n),this._$AH=i}}_$AC(e){let t=Ee.get(e.strings);return t===void 0&&Ee.set(e.strings,t=new N(e)),t}k(e){he(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let i of e)r===t.length?t.push(s=new o(this.O(O()),this.O(O()),this,this.options)):s=t[r],s._$AI(i),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=xe(e).nextSibling;xe(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,i){this.type=1,this._$AH=m,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=m}_$AI(e,t=this,s,r){let i=this.strings,n=!1;if(i===void 0)e=E(this,e,t,0),n=!L(e)||e!==this._$AH&&e!==$,n&&(this._$AH=e);else{let d=e,a,p;for(e=i[0],a=0;a<i.length-1;a++)p=E(this,d[s+a],t,a),p===$&&(p=this._$AH[a]),n||=!L(p)||p!==this._$AH[a],p===m?e=m:e!==m&&(e+=(p??"")+i[a+1]),this._$AH[a]=p}n&&!r&&this.j(e)}j(e){e===m?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},q=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===m?void 0:e}},W=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==m)}},Y=class extends C{constructor(e,t,s,r,i){super(e,t,s,r,i),this.type=5}_$AI(e,t=this){if((e=E(this,e,t,0)??m)===$)return;let s=this._$AH,r=e===m&&s!==m||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,i=e!==m&&(s===m||r);r&&this.element.removeEventListener(this.name,this,s),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},F=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){E(this,e)}},Re={M:le,P:x,A:de,C:1,L:Me,R:V,D:Ce,V:E,I:T,H:C,N:W,U:Y,B:q,F},Xe=ae.litHtmlPolyfillSupport;Xe?.(N,T),(ae.litHtmlVersions??=[]).push("3.3.3");var Ue=(o,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let i=t?.renderBefore??null;s._$litPart$=r=new T(e.insertBefore(O(),i),i,void 0,t??{})}return r._$AI(o),r};var ce=globalThis,_=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ue(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return $}};_._$litElement$=!0,_.finalized=!0,ce.litElementHydrateSupport?.({LitElement:_});var Ze=ce.litElementPolyfillSupport;Ze?.({LitElement:_});(ce.litElementVersions??=[]).push("4.2.2");var G={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},J=o=>(...e)=>({_$litDirective$:o,values:e}),P=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,s){this._$Ct=e,this._$AM=t,this._$Ci=s}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var He=J(class extends P{constructor(o){if(super(o),o.type!==G.ATTRIBUTE||o.name!=="class"||o.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(e=>o[e]).join(" ")+" "}update(o,[e]){if(this.st===void 0){this.st=new Set,o.strings!==void 0&&(this.nt=new Set(o.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(let s in e)e[s]&&!this.nt?.has(s)&&this.st.add(s);return this.render(e)}let t=o.element.classList;for(let s of this.st)s in e||(t.remove(s),this.st.delete(s));for(let s in e){let r=!!e[s];r===this.st.has(s)||this.nt?.has(s)||(r?(t.add(s),this.st.add(s)):(t.remove(s),this.st.delete(s)))}return $}});var{I:et}=Re,Oe=o=>o;var Le=()=>document.createComment(""),M=(o,e,t)=>{let s=o._$AA.parentNode,r=e===void 0?o._$AB:e._$AA;if(t===void 0){let i=s.insertBefore(Le(),r),n=s.insertBefore(Le(),r);t=new et(i,n,o,o.options)}else{let i=t._$AB.nextSibling,n=t._$AM,d=n!==o;if(d){let a;t._$AQ?.(o),t._$AM=o,t._$AP!==void 0&&(a=o._$AU)!==n._$AU&&t._$AP(a)}if(i!==r||d){let a=t._$AA;for(;a!==i;){let p=Oe(a).nextSibling;Oe(s).insertBefore(a,r),a=p}}}return t},A=(o,e,t=o)=>(o._$AI(e,t),o),tt={},Ne=(o,e=tt)=>o._$AH=e,Ie=o=>o._$AH,Q=o=>{o._$AR(),o._$AA.remove()};var Be=(o,e,t)=>{let s=new Map;for(let r=e;r<=t;r++)s.set(o[r],r);return s},De=J(class extends P{constructor(o){if(super(o),o.type!==G.CHILD)throw Error("repeat() can only be used in text expressions")}dt(o,e,t){let s;t===void 0?t=e:e!==void 0&&(s=e);let r=[],i=[],n=0;for(let d of o)r[n]=s?s(d,n):n,i[n]=t(d,n),n++;return{values:i,keys:r}}render(o,e,t){return this.dt(o,e,t).values}update(o,[e,t,s]){let r=Ie(o),{values:i,keys:n}=this.dt(e,t,s);if(!Array.isArray(r))return this.ut=n,i;let d=this.ut??=[],a=[],p,f,l=0,c=r.length-1,h=0,g=i.length-1;for(;l<=c&&h<=g;)if(r[l]===null)l++;else if(r[c]===null)c--;else if(d[l]===n[h])a[h]=A(r[l],i[h]),l++,h++;else if(d[c]===n[g])a[g]=A(r[c],i[g]),c--,g--;else if(d[l]===n[g])a[g]=A(r[l],i[g]),M(o,a[g+1],r[l]),l++,g--;else if(d[c]===n[h])a[h]=A(r[c],i[h]),M(o,r[l],r[c]),c--,h++;else if(p===void 0&&(p=Be(n,h,g),f=Be(d,l,c)),p.has(d[l]))if(p.has(d[c])){let b=f.get(n[h]),te=b!==void 0?r[b]:null;if(te===null){let me=M(o,r[l]);A(me,i[h]),a[h]=me}else a[h]=A(te,i[h]),M(o,r[l],te),r[b]=null;h++}else Q(r[c]),c--;else Q(r[l]),l++;for(;h<=g;){let b=M(o,a[g+1]);A(b,i[h]),a[h++]=b}for(;l<=c;){let b=r[l++];b!==null&&Q(b)}return this.ut=n,Ne(o,a),$}});var u={askLabel:"Ask Kora",askHint:"about KEBS.AI",bookDemo:"Book a demo",opening:"Opening…",unavailable:"Kora is unavailable right now. You can still book a demo and our team will help.",retry:"Try again",dialogLabel:"Kora, the KEBS.AI assistant",title:"Kora",badge:"AI assistant",close:"Close chat",greeting:"Hi, I'm Kora, an AI assistant for KEBS.AI. Ask me about the platform, or I can help you book a demo.",demoMode:"Demo mode: the Kora backend is not connected yet, so replies are placeholders.",composerLabel:"Message Kora",composerPlaceholder:"Ask about KEBS.AI…",send:"Send",stop:"Stop",notice:"Kora is an AI assistant and can make mistakes. Check important details with our team.",visitorSaid:"You said:",koraSaid:"Kora said:",replying:"Kora is replying",stopped:"Stopped.",replyFailed:"I can't answer right now. Please book a demo and our team will help.",chipsLabel:"Suggested questions",chips:["What does KEBS.AI do?","Tell me about timesheets","How do I book a demo?"]};var I={spark:{d:"M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z",fill:!0},close:{d:"M6 6l12 12M18 6L6 18",fill:!1},send:{d:"M12 19V5M5 12l7-7 7 7",fill:!1},stop:{d:"M7 7h10v10H7z",fill:!0}};var st=/\b(demo|book|trial)\b/i,ot="You can book a demo any time with the Book a demo button at the top of this panel. (This is a placeholder reply: the Kora backend is not connected yet.)",rt="Thanks for your question. This is a placeholder reply: the Kora backend is not connected yet, so I can't answer questions about KEBS.AI. You can book a demo with the button above and our team will help.",it=(o,e)=>new Promise(t=>{if(o<=0||e.aborted)return t();let s=setTimeout(t,o);e.addEventListener("abort",()=>{clearTimeout(s),t()},{once:!0})});function ue(o={}){let e=o.delayMs??30;return{async*reply(t,s){let i=(st.test(t.text)?ot:rt).split(" ");for(let[n,d]of i.entries()){if(await it(e,s),s.aborted)return;yield n===0?d:` ${d}`}}}}var Ke=`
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
`;var je=oe`
  :host {
    all: initial;
    ${K(Ke)}
    display: none;
    pointer-events: auto;
    font-family: var(--kora-font);
    font-size: 15px;
    line-height: 1.45;
    color: var(--kora-ink);
  }
  :host([open]) {
    display: block;
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  button,
  a,
  textarea {
    font: inherit;
  }
  :focus-visible {
    outline: 2px solid var(--kora-focus);
    outline-offset: 2px;
  }

  /* Reset on the container inside the shadow tree, not on :host: a page rule such as "* { font-family: x !important }"
     reaches the host element and beats :host, but it cannot reach this. */
  .panel {
    all: initial;
    box-sizing: border-box;
    font-family: var(--kora-font);
    font-size: 15px;
    line-height: 1.45;
    color: var(--kora-ink);
  }
  .panel {
    display: flex;
    flex-direction: column;
    width: min(680px, calc(100vw - 24px));
    height: min(620px, calc(100dvh - 32px));
    margin: 0 12px calc(16px + env(safe-area-inset-bottom, 0px));
    overflow: hidden;
    background: var(--kora-surface);
    border: 1px solid var(--kora-border);
    border-radius: 16px;
    box-shadow: var(--kora-shadow);
  }

  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 12px 12px 16px;
    border-bottom: 1px solid var(--kora-border);
  }
  .title {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .logo {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    flex: none;
    border-radius: 50%;
    background: var(--kora-primary);
    color: #fff;
  }
  h2 {
    margin: 0;
    font-size: 16px;
    font-weight: 700;
  }
  .badge {
    padding: 2px 8px;
    border-radius: 999px;
    background: var(--kora-tint);
    color: var(--kora-primary-pressed);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }
  .actions {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .demo {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--kora-primary);
    color: #fff;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }
  .demo:hover {
    background: var(--kora-primary-hover);
  }
  .demo:active {
    background: var(--kora-primary-pressed);
  }
  .icon-button {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--kora-muted);
    cursor: pointer;
  }
  .icon-button:hover {
    background: var(--kora-surface-alt);
    color: var(--kora-ink);
  }

  .banner {
    margin: 0;
    padding: 8px 16px;
    background: var(--kora-surface-alt);
    border-bottom: 1px solid var(--kora-border);
    color: var(--kora-muted);
    font-size: 13px;
  }

  .log {
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .message {
    max-width: 86%;
    padding: 10px 14px;
    border-radius: 16px;
    overflow-wrap: anywhere;
  }
  .text {
    white-space: pre-wrap;
  }
  .message.kora {
    align-self: flex-start;
    border-bottom-left-radius: 4px;
    background: var(--kora-surface-alt);
  }
  .message.visitor {
    align-self: flex-end;
    border-bottom-right-radius: 4px;
    background: var(--kora-primary);
    color: #fff;
  }
  .message.failed {
    border: 1px solid var(--kora-danger);
    background: var(--kora-surface);
    color: var(--kora-danger);
  }
  .dots {
    display: inline-flex;
    gap: 4px;
    align-items: center;
    height: 1.2em;
  }
  .dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--kora-muted);
  }
  @media (prefers-reduced-motion: no-preference) {
    .dots i {
      animation: kora-pulse 1.1s ease-in-out infinite;
    }
    .dots i:nth-child(2) {
      animation-delay: 0.15s;
    }
    .dots i:nth-child(3) {
      animation-delay: 0.3s;
    }
    @keyframes kora-pulse {
      0%,
      80%,
      100% {
        opacity: 0.3;
      }
      40% {
        opacity: 1;
      }
    }
    .panel {
      animation: kora-rise 0.18s ease-out;
    }
    @keyframes kora-rise {
      from {
        opacity: 0;
        transform: translateY(12px);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
  }

  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .chip {
    padding: 8px 14px;
    border: 1px solid var(--kora-border);
    border-radius: 999px;
    background: var(--kora-surface);
    color: var(--kora-primary-pressed);
    font-weight: 500;
    cursor: pointer;
  }
  .chip:hover {
    background: var(--kora-tint);
    border-color: var(--kora-primary);
  }

  form {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 12px 16px 8px;
    border-top: 1px solid var(--kora-border);
  }
  textarea {
    flex: 1 1 auto;
    min-height: 44px;
    max-height: 140px;
    padding: 10px 14px;
    border: 1px solid var(--kora-border);
    border-radius: 22px;
    background: var(--kora-surface);
    color: var(--kora-ink);
    resize: none;
  }
  textarea::placeholder {
    color: var(--kora-muted);
  }
  .send {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    flex: none;
    border: 0;
    border-radius: 50%;
    background: var(--kora-primary);
    color: #fff;
    cursor: pointer;
  }
  .send:hover:not(:disabled) {
    background: var(--kora-primary-hover);
  }
  .send:disabled {
    background: var(--kora-border);
    color: var(--kora-muted);
    cursor: not-allowed;
  }
  .notice {
    margin: 0;
    padding: 0 16px 12px;
    color: var(--kora-muted);
    font-size: 12px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 640px) {
    .panel {
      width: 100vw;
      height: min(85dvh, calc(100dvh - 16px));
      margin: 0;
      padding-bottom: env(safe-area-inset-bottom, 0px);
      border-radius: 16px 16px 0 0;
      border-bottom: 0;
    }
    .message {
      max-width: 92%;
    }
  }
`;var Z="kora-widget",nt=48,X=(o,e=20)=>y`<svg viewBox="0 0 24 24" width=${e} height=${e} aria-hidden="true" focusable="false">
    <path
      d=${o.d}
      fill=${o.fill?"currentColor":"none"}
      stroke=${o.fill?"none":"currentColor"}
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    ></path>
  </svg>`,ee=class extends _{constructor(){super();this.responder=ue();this.onClose=()=>{};this.context={};this.nextId=1;this.controller=null;this.stickToBottom=!0;this.open=!1,this.demoUrl="/demo/",this.demoMode=!0,this.messages=[{id:0,role:"kora",text:u.greeting}],this.draft="",this.busy=!1,this.announcement=""}static{this.properties={open:{type:Boolean,reflect:!0},demoUrl:{type:String},demoMode:{type:Boolean},messages:{state:!0},draft:{state:!0},busy:{state:!0},announcement:{state:!0}}}static{this.styles=je}disconnectedCallback(){this.controller?.abort(),super.disconnectedCallback()}async focusComposer(){await this.updateComplete,this.renderRoot.querySelector("textarea")?.focus()}updated(t){t.has("open")&&this.open&&this.focusComposer();let s=this.renderRoot.querySelector(".log");s&&t.has("messages")&&this.stickToBottom&&(s.scrollTop=s.scrollHeight);let r=this.renderRoot.querySelector("textarea");r&&(r.style.height="auto",r.style.height=`${Math.min(r.scrollHeight,140)}px`)}setReply(t,s,r=!1){this.messages=this.messages.map(i=>i.id===t?{...i,text:s,failed:r}:i)}async send(t){let s=t.trim();if(s===""||this.busy)return;let r=this.messages,i={id:this.nextId++,role:"kora",text:""};this.messages=[...r,{id:this.nextId++,role:"visitor",text:s},i],this.draft="",this.busy=!0,this.announcement=u.replying,this.stickToBottom=!0;let n=new AbortController;this.controller=n;let d="";try{for await(let a of this.responder.reply({text:s,history:r,context:this.context},n.signal))d+=a,this.setReply(i.id,d);if(d===""){let a=n.signal.aborted;this.setReply(i.id,a?u.stopped:u.replyFailed,!a),d=a?u.stopped:u.replyFailed}}catch{n.signal.aborted||(this.setReply(i.id,u.replyFailed,!0),d=u.replyFailed)}finally{this.announcement=d,this.busy=!1,this.controller=null}this.focusComposer()}stop(){this.controller?.abort()}requestClose(){this.open=!1,this.onClose()}onPanelKeydown(t){t.key==="Escape"&&(t.stopPropagation(),this.requestClose())}onComposerKeydown(t){t.key==="Enter"&&!t.shiftKey&&!t.isComposing&&(t.preventDefault(),this.send(this.draft))}onLogScroll(t){let s=t.currentTarget;this.stickToBottom=s.scrollHeight-s.scrollTop-s.clientHeight<nt}renderMessage(t){let s=t.text===""&&this.busy;return y`<div class=${He({message:!0,[t.role]:!0,failed:t.failed===!0})}>
      <span class="sr-only">${t.role==="visitor"?u.visitorSaid:u.koraSaid} </span>
      ${s?y`<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>`:y`<span class="text">${t.text}</span>`}
    </div>`}renderChips(){return this.messages.length!==1||this.busy?m:y`<ul class="chips" aria-label=${u.chipsLabel}>
      ${u.chips.map(t=>y`<li><button class="chip" type="button" @click=${()=>{this.send(t)}}>${t}</button></li>`)}
    </ul>`}render(){let t=this.draft.trim()!==""&&!this.busy;return y`
      <section
        class="panel"
        role="dialog"
        aria-modal="false"
        aria-label=${u.dialogLabel}
        @keydown=${this.onPanelKeydown}
      >
        <header>
          <div class="title">
            <span class="logo" aria-hidden="true">${X(I.spark,18)}</span>
            <h2>${u.title}</h2>
            <span class="badge">${u.badge}</span>
          </div>
          <div class="actions">
            <a class="demo" href=${this.demoUrl}>${u.bookDemo}</a>
            <button class="icon-button" type="button" aria-label=${u.close} @click=${this.requestClose}>
              ${X(I.close)}
            </button>
          </div>
        </header>
        ${this.demoMode?y`<p class="banner">${u.demoMode}</p>`:m}
        <div class="log" role="log" aria-live="off" aria-busy=${this.busy?"true":"false"} @scroll=${this.onLogScroll}>
          ${De(this.messages,s=>s.id,s=>this.renderMessage(s))} ${this.renderChips()}
        </div>
        <div class="sr-only" role="status" aria-live="polite">${this.announcement}</div>
        <form
          @submit=${s=>{s.preventDefault(),this.send(this.draft)}}
        >
          <textarea
            rows="1"
            aria-label=${u.composerLabel}
            placeholder=${u.composerPlaceholder}
            .value=${this.draft}
            @input=${s=>this.draft=s.target.value}
            @keydown=${this.onComposerKeydown}
          ></textarea>
          ${this.busy?y`<button class="send" type="button" aria-label=${u.stop} @click=${this.stop}>
                ${X(I.stop)}
              </button>`:y`<button class="send" type="submit" aria-label=${u.send} ?disabled=${!t}>
                ${X(I.send)}
              </button>`}
        </form>
        <p class="notice">${u.notice}</p>
      </section>
    `}};customElements.get(Z)||customElements.define(Z,ee);function is(o,e){let t=document.createElement(Z);return t.demoUrl=fe(e.demoUrl,document.baseURI)??new URL("/demo/",document.baseURI).href,t.onClose=e.onClose,t.context=e.context??{},e.responder&&(t.responder=e.responder,t.demoMode=!1),o.append(t),{open:()=>{t.open=!0},close:()=>{t.open=!1},destroy:()=>{t.remove()},setContext:s=>{t.context=s}}}export{ee as KoraWidget,ue as createPlaceholderResponder,is as mount};
