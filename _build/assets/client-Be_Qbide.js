const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/_...404_-DtbWO2TY.js","assets/Page-B_UJC5-L.js","assets/index-lZRZC7xJ.js","assets/about-D3ih_S-X.js","assets/Contact-BEd9qhE9.js","assets/content-Q1xdeoZt.js","assets/about-Czg73Ery.css","assets/index-sOfvKQv9.js","assets/index-Bekp9Ixb.css","assets/publications-gWm8LmIo.js","assets/publication-filter-CU74psXJ.js","assets/text-D0RB73KE.js","assets/publication-filter-aU-W30nu.css","assets/research-C30OFTob.js","assets/research-C-Y1GwYt.css","assets/teaching-qu-41taQ.js","assets/tools-DaVTztXu.js","assets/tools-BusYYXOU.css"])))=>i.map(i=>d[i]);
/* empty css              *//* empty css              */import{a as te,i as Pe}from"./publication-filter-CU74psXJ.js";/* empty css                 *//* empty css              */import{r as ee,c as Q,g as ne,u as re,a as se,b as J,d as P,o as wt,e as ae,i as je,s as Ce,f as Se,h as Ee,j as y,k as Te,S as q,l as Ve,m as kt,n as yt,p as Re,q as L,t as _,w as it,x as lt,y as ct,z as A,A as ze,F as Z,B as I,C as Qt,D as b,E as ht,G as ft,H as Ct,I as oe,J as Qe,K as Ie,M as Ne,T as Oe,L as Ze,N as Be}from"./index-lZRZC7xJ.js";import"./text-D0RB73KE.js";const vt="Invariant Violation",{setPrototypeOf:De=function(t,e){return t.__proto__=e,t}}=Object;class St extends Error{framesToPop=1;name=vt;constructor(e=vt){super(typeof e=="number"?`${vt}: ${e} (see https://github.com/apollographql/invariant-packages)`:e),De(this,St.prototype)}}function xt(t,e){if(!t)throw new St(e)}const Fe=/^[A-Za-z]:\//;function We(t=""){return t&&t.replace(/\\/g,"/").replace(Fe,e=>e.toUpperCase())}const Ue=/^[/\\]{2}/,qe=/^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/,Ke=/^[A-Za-z]:$/,Ge=function(t){if(t.length===0)return".";t=We(t);const e=t.match(Ue),n=At(t),r=t[t.length-1]==="/";return t=Je(t,!n),t.length===0?n?"/":r?"./":".":(r&&(t+="/"),Ke.test(t)&&(t+="/"),e?n?`//${t}`:`//./${t}`:n&&!At(t)?`/${t}`:t)},ie=function(...t){if(t.length===0)return".";let e;for(const n of t)n&&n.length>0&&(e===void 0?e=n:e+=`/${n}`);return e===void 0?".":Ge(e.replace(/\/\/+/g,"/"))};function Je(t,e){let n="",r=0,s=-1,a=0,i=null;for(let o=0;o<=t.length;++o){if(o<t.length)i=t[o];else{if(i==="/")break;i="/"}if(i==="/"){if(!(s===o-1||a===1))if(a===2){if(n.length<2||r!==2||n[n.length-1]!=="."||n[n.length-2]!=="."){if(n.length>2){const c=n.lastIndexOf("/");c===-1?(n="",r=0):(n=n.slice(0,c),r=n.length-1-n.lastIndexOf("/")),s=o,a=0;continue}else if(n.length>0){n="",r=0,s=o,a=0;continue}}e&&(n+=n.length>0?"/..":"..",r=2)}else n.length>0?n+=`/${t.slice(s+1,o)}`:n=t.slice(s+1,o),r=o-s-1;s=o,a=0}else i==="."&&a!==-1?++a:a=-1}return n}const At=function(t){return qe.test(t)};function Xe(t){return`virtual:${t}`}function Ye(t){return t.handler?.endsWith(".html")?At(t.handler)?t.handler:ie(t.root,t.handler):`$vinxi/handler/${t.name}`}const tn=new Proxy({},{get(t,e){return xt(typeof e=="string","Bundler name should be a string"),{name:e,type:"client",handler:Xe(Ye({name:e})),baseURL:"/_build",chunks:new Proxy({},{get(n,r){xt(typeof r=="string","Chunk expected");let s=ie("/_build",r+".mjs");return{import(){return import(s)},output:{path:s}}}}),inputs:new Proxy({},{get(n,r){xt(typeof r=="string","Input must be string");let s=window.manifest[r].output;return{async import(){return import(s)},async assets(){return window.manifest[r].assets},output:{path:s}}}})}}});globalThis.MANIFEST=tn;function le(){let t=new Set;function e(s){return t.add(s),()=>t.delete(s)}let n=!1;function r(s,a){if(n)return!(n=!1);const i={to:s,options:a,defaultPrevented:!1,preventDefault:()=>i.defaultPrevented=!0};for(const o of t)o.listener({...i,from:o.location,retry:c=>{c&&(n=!0),o.navigate(s,{...a,resolve:!1})}});return!i.defaultPrevented}return{subscribe:e,confirm:r}}let Pt;function Et(){(!window.history.state||window.history.state._depth==null)&&window.history.replaceState({...window.history.state,_depth:window.history.length-1},""),Pt=window.history.state._depth}Et();function en(t){return{...t,_depth:window.history.state&&window.history.state._depth}}function nn(t,e){let n=!1;return()=>{const r=Pt;Et();const s=r==null?null:Pt-r;if(n){n=!1;return}s&&e(s)?(n=!0,window.history.go(-s)):t()}}const rn=/^(?:[a-z0-9]+:)?\/\//i,sn=/^\/+|(\/)\/+$/g,ce="http://sr";function st(t,e=!1){const n=t.replace(sn,"$1");return n?e||/^[?#]/.test(n)?n:"/"+n:""}function dt(t,e,n){if(rn.test(e))return;const r=st(t),s=n&&st(n);let a="";return!s||e.startsWith("/")?a=r:s.toLowerCase().indexOf(r.toLowerCase())!==0?a=r+s:a=s,(a||"/")+st(e,!a)}function an(t,e){if(t==null)throw new Error(e);return t}function on(t,e){return st(t).replace(/\/*(\*.*)?$/g,"")+st(e)}function he(t){const e={};return t.searchParams.forEach((n,r)=>{r in e?Array.isArray(e[r])?e[r].push(n):e[r]=[e[r],n]:e[r]=n}),e}function ln(t,e,n){const[r,s]=t.split("/*",2),a=r.split("/").filter(Boolean),i=a.length;return o=>{const c=o.split("/").filter(Boolean),l=c.length-i;if(l<0||l>0&&s===void 0&&!e)return null;const h={path:i?"":"/",params:{}},m=g=>n===void 0?void 0:n[g];for(let g=0;g<i;g++){const w=a[g],f=w[0]===":",d=f?c[g]:c[g].toLowerCase(),u=f?w.slice(1):w.toLowerCase();if(f&&bt(d,m(u)))h.params[u]=d;else if(f||!bt(d,u))return null;h.path+=`/${d}`}if(s){const g=l?c.slice(-l).join("/"):"";if(bt(g,m(s)))h.params[s]=g;else return null}return h}}function bt(t,e){const n=r=>r===t;return e===void 0?!0:typeof e=="string"?n(e):typeof e=="function"?e(t):Array.isArray(e)?e.some(n):e instanceof RegExp?e.test(t):!1}function cn(t){const[e,n]=t.pattern.split("/*",2),r=e.split("/").filter(Boolean);return r.reduce((s,a)=>s+(a.startsWith(":")?2:3),r.length-(n===void 0?0:1))}function de(t){const e=new Map,n=ne();return new Proxy({},{get(r,s){return e.has(s)||ee(n,()=>e.set(s,Q(()=>t()[s]))),e.get(s)()},getOwnPropertyDescriptor(){return{enumerable:!0,configurable:!0}},ownKeys(){return Reflect.ownKeys(t())}})}function ue(t){let e=/(\/?\:[^\/]+)\?/.exec(t);if(!e)return[t];let n=t.slice(0,e.index),r=t.slice(e.index+e[0].length);const s=[n,n+=e[1]];for(;e=/^(\/\:[^\/]+)\?/.exec(r);)s.push(n+=e[1]),r=r.slice(e[0].length);return ue(r).reduce((a,i)=>[...a,...s.map(o=>o+i)],[])}const hn=100,fe=se(),ge=se(),dn=()=>an(re(fe),"<A> and 'use' router primitives can be only used inside a Route."),un=()=>dn().location;function fn(t,e=""){const{component:n,preload:r,load:s,children:a,info:i}=t,o=!a||Array.isArray(a)&&!a.length,c={key:t,component:n,preload:r||s,info:i};return pe(t.path).reduce((l,h)=>{for(const m of ue(h)){const g=on(e,m);let w=o?g:g.split("/*",1)[0];w=w.split("/").map(f=>f.startsWith(":")||f.startsWith("*")?f:encodeURIComponent(f)).join("/"),l.push({...c,originalPath:h,pattern:w,matcher:ln(w,!o,t.matchFilters)})}return l},[])}function gn(t,e=0){return{routes:t,score:cn(t[t.length-1])*1e4-e,matcher(n){const r=[];for(let s=t.length-1;s>=0;s--){const a=t[s],i=a.matcher(n);if(!i)return null;r.unshift({...i,route:a})}return r}}}function pe(t){return Array.isArray(t)?t:[t]}function me(t,e="",n=[],r=[]){const s=pe(t);for(let a=0,i=s.length;a<i;a++){const o=s[a];if(o&&typeof o=="object"){o.hasOwnProperty("path")||(o.path="");const c=fn(o,e);for(const l of c){n.push(l);const h=Array.isArray(o.children)&&o.children.length===0;if(o.children&&!h)me(o.children,l.pattern,n,r);else{const m=gn([...n],r.length);r.push(m)}n.pop()}}}return n.length?r:r.sort((a,i)=>i.score-a.score)}function Mt(t,e){for(let n=0,r=t.length;n<r;n++){const s=t[n].matcher(e);if(s)return s}return[]}function pn(t,e,n){const r=new URL(ce),s=Q(h=>{const m=t();try{return new URL(m,r)}catch{return console.error(`Invalid path ${m}`),h}},r,{equals:(h,m)=>h.href===m.href}),a=Q(()=>s().pathname),i=Q(()=>s().search,!0),o=Q(()=>s().hash),c=()=>"",l=wt(i,()=>he(s()));return{get pathname(){return a()},get search(){return i()},get hash(){return o()},get state(){return e()},get key(){return c()},query:n?n(l):de(l)}}let G;function mn(){return G}function wn(t,e,n,r={}){const{signal:[s,a],utils:i={}}=t,o=i.parsePath||(v=>v),c=i.renderPath||(v=>v),l=i.beforeLeave||le(),h=dt("",r.base||"");if(h===void 0)throw new Error(`${h} is not a valid base path`);h&&!s().value&&a({value:h,replace:!0,scroll:!1});const[m,g]=J(!1);let w;const f=(v,M)=>{M.value===d()&&M.state===p()||(w===void 0&&g(!0),G=v,w=M,Ce(()=>{w===M&&(u(w.value),k(w.state),Ee(),E[1](j=>j.filter(T=>T.pending)))}).finally(()=>{w===M&&Se(()=>{G=void 0,v==="navigate"&&$(w),g(!1),w=void 0})}))},[d,u]=J(s().value),[p,k]=J(s().state),C=pn(d,p,i.queryWrapper),x=[],E=J([]),S=Q(()=>typeof r.transformUrl=="function"?Mt(e(),r.transformUrl(C.pathname)):Mt(e(),C.pathname)),B=()=>{const v=S(),M={};for(let j=0;j<v.length;j++)Object.assign(M,v[j].params);return M},nt=i.paramsWrapper?i.paramsWrapper(B,e):de(B),Y={pattern:h,path:()=>h,outlet:()=>null,resolvePath(v){return dt(h,v)}};return P(wt(s,v=>f("native",v),{defer:!0})),{base:Y,location:C,params:nt,isRouting:m,renderPath:c,parsePath:o,navigatorFactory:H,matches:S,beforeLeave:l,preloadRoute:R,singleFlight:r.singleFlight===void 0?!0:r.singleFlight,submissions:E};function rt(v,M,j){ae(()=>{if(typeof M=="number"){M&&(i.go?i.go(M):console.warn("Router integration does not support relative routing"));return}const T=!M||M[0]==="?",{replace:D,resolve:z,scroll:F,state:W}={replace:!1,resolve:!T,scroll:!0,...j},U=z?v.resolvePath(M):dt(T&&C.pathname||"",M);if(U===void 0)throw new Error(`Path '${M}' is not a routable path`);if(x.length>=hn)throw new Error("Too many redirects");const zt=d();(U!==zt||W!==p())&&(je||l.confirm(U,j)&&(x.push({value:zt,replace:D,scroll:F,state:p()}),f("navigate",{value:U,state:W})))})}function H(v){return v=v||re(ge)||Y,(M,j)=>rt(v,M,j)}function $(v){const M=x[0];M&&(a({...v,replace:M.replace,scroll:M.scroll}),x.length=0)}function R(v,M){const j=Mt(e(),v.pathname),T=G;G="preload";for(let D in j){const{route:z,params:F}=j[D];z.component&&z.component.preload&&z.component.preload();const{preload:W}=z;M&&W&&ee(n(),()=>W({params:F,location:{pathname:v.pathname,search:v.search,hash:v.hash,query:he(v),state:null,key:""},intent:"preload"}))}G=T}}function kn(t,e,n,r){const{base:s,location:a,params:i}=t,{pattern:o,component:c,preload:l}=r().route,h=Q(()=>r().path);c&&c.preload&&c.preload();const m=l?l({params:i,location:a,intent:G||"initial"}):void 0;return{parent:e,pattern:o,path:h,outlet:()=>c?y(c,{params:i,location:a,data:m,get children(){return n()}}):n(),resolvePath(w){return dt(s.path(),w,h())}}}const yn=t=>e=>{const{base:n}=e,r=Te(()=>e.children),s=Q(()=>me(r(),e.base||""));let a;const i=wn(t,s,()=>a,{base:n,singleFlight:e.singleFlight,transformUrl:e.transformUrl});return t.create&&t.create(i),y(fe.Provider,{value:i,get children(){return y(vn,{routerState:i,get root(){return e.root},get preload(){return e.rootPreload||e.rootLoad},get children(){return[Q(()=>(a=ne())&&null),y(xn,{routerState:i,get branches(){return s()}})]}})}})};function vn(t){const e=t.routerState.location,n=t.routerState.params,r=Q(()=>t.preload&&ae(()=>{t.preload({params:n,location:e,intent:mn()||"initial"})}));return y(q,{get when(){return t.root},keyed:!0,get fallback(){return t.children},children:s=>y(s,{params:n,location:e,get data(){return r()},get children(){return t.children}})})}function xn(t){const e=[];let n;const r=Q(wt(t.routerState.matches,(s,a,i)=>{let o=a&&s.length===a.length;const c=[];for(let l=0,h=s.length;l<h;l++){const m=a&&a[l],g=s[l];i&&m&&g.route.key===m.route.key?c[l]=i[l]:(o=!1,e[l]&&e[l](),Ve(w=>{e[l]=w,c[l]=kn(t.routerState,c[l-1]||t.routerState.base,It(()=>r()[l+1]),()=>t.routerState.matches()[l])}))}return e.splice(s.length).forEach(l=>l()),i&&o?i:(n=c[0],c)}));return It(()=>r()&&n)()}const It=t=>()=>y(q,{get when(){return t()},keyed:!0,children:e=>y(ge.Provider,{value:e,get children(){return e.outlet()}})});function bn([t,e],n,r){return[t,r?s=>e(r(s)):e]}function Mn(t){let e=!1;const n=s=>typeof s=="string"?{value:s}:s,r=bn(J(n(t.get()),{equals:(s,a)=>s.value===a.value&&s.state===a.state}),void 0,s=>(!e&&t.set(s),yt.registry&&!yt.done&&(yt.done=!0),s));return t.init&&kt(t.init((s=t.get())=>{e=!0,r[1](n(s)),e=!1})),yn({signal:r,create:t.create,utils:t.utils})}function Ln(t,e,n){return t.addEventListener(e,n),()=>t.removeEventListener(e,n)}function $n(t,e){const n=t&&document.getElementById(t);n?n.scrollIntoView():e&&window.scrollTo(0,0)}const _n=new Map;function Hn(t=!0,e=!1,n="/_server",r){return s=>{const a=s.base.path(),i=s.navigatorFactory(s.base);let o,c;function l(d){return d.namespaceURI==="http://www.w3.org/2000/svg"}function h(d){if(d.defaultPrevented||d.button!==0||d.metaKey||d.altKey||d.ctrlKey||d.shiftKey)return;const u=d.composedPath().find(S=>S instanceof Node&&S.nodeName.toUpperCase()==="A");if(!u||e&&!u.hasAttribute("link"))return;const p=l(u),k=p?u.href.baseVal:u.href;if((p?u.target.baseVal:u.target)||!k&&!u.hasAttribute("state"))return;const x=(u.getAttribute("rel")||"").split(/\s+/);if(u.hasAttribute("download")||x&&x.includes("external"))return;const E=p?new URL(k,document.baseURI):new URL(k);if(!(E.origin!==window.location.origin||a&&E.pathname&&!E.pathname.toLowerCase().startsWith(a.toLowerCase())))return[u,E]}function m(d){const u=h(d);if(!u)return;const[p,k]=u,C=s.parsePath(k.pathname+k.search+k.hash),x=p.getAttribute("state");d.preventDefault(),i(C,{resolve:!1,replace:p.hasAttribute("replace"),scroll:!p.hasAttribute("noscroll"),state:x?JSON.parse(x):void 0})}function g(d){const u=h(d);if(!u)return;const[p,k]=u;r&&(k.pathname=r(k.pathname)),s.preloadRoute(k,p.getAttribute("preload")!=="false")}function w(d){clearTimeout(o);const u=h(d);if(!u)return c=null;const[p,k]=u;c!==p&&(r&&(k.pathname=r(k.pathname)),o=setTimeout(()=>{s.preloadRoute(k,p.getAttribute("preload")!=="false"),c=p},20))}function f(d){if(d.defaultPrevented)return;let u=d.submitter&&d.submitter.hasAttribute("formaction")?d.submitter.getAttribute("formaction"):d.target.getAttribute("action");if(!u)return;if(!u.startsWith("https://action/")){const k=new URL(u,ce);if(u=s.parsePath(k.pathname+k.search),!u.startsWith(n))return}if(d.target.method.toUpperCase()!=="POST")throw new Error("Only POST forms are supported for Actions");const p=_n.get(u);if(p){d.preventDefault();const k=new FormData(d.target,d.submitter);p.call({r:s,f:d.target},d.target.enctype==="multipart/form-data"?k:new URLSearchParams(k))}}Re(["click","submit"]),document.addEventListener("click",m),t&&(document.addEventListener("mousemove",w,{passive:!0}),document.addEventListener("focusin",g,{passive:!0}),document.addEventListener("touchstart",g,{passive:!0})),document.addEventListener("submit",f),kt(()=>{document.removeEventListener("click",m),t&&(document.removeEventListener("mousemove",w),document.removeEventListener("focusin",g),document.removeEventListener("touchstart",g)),document.removeEventListener("submit",f)})}}function An(t){const e=()=>{const r=window.location.pathname.replace(/^\/+/,"/")+window.location.search,s=window.history.state&&window.history.state._depth&&Object.keys(window.history.state).length===1?void 0:window.history.state;return{value:r+window.location.hash,state:s}},n=le();return Mn({get:e,set({value:r,replace:s,scroll:a,state:i}){s?window.history.replaceState(en(i),"",r):window.history.pushState(i,"",r),$n(decodeURIComponent(window.location.hash.slice(1)),a),Et()},init:r=>Ln(window,"popstate",nn(r,s=>{if(s&&s<0)return!n.confirm(s);{const a=e();return!n.confirm(a.value,{state:a.state})}})),create:Hn(t.preload,t.explicitLinks,t.actionBase,t.transformUrl),utils:{go:r=>window.history.go(r),beforeLeave:n}})(t)}function Pn(t){t.forEach(e=>{if(!e.attrs.href)return;let n=document.head.querySelector(`link[href="${e.attrs.href}"]`);n||(n=document.createElement("link"),n.setAttribute("rel","preload"),n.setAttribute("as","style"),n.setAttribute("href",e.attrs.href),document.head.appendChild(n))})}var jn=_("<style>"),Cn=_("<link>"),Sn=_("<script> "),En=_("<noscript>");const Tn={style:t=>(()=>{var e=L(jn);return it(e,lt(()=>t.attrs),!1,!0),A(e,()=>t.children),ct(),e})(),link:t=>(()=>{var e=L(Cn);return it(e,lt(()=>t.attrs),!1,!1),ct(),e})(),script:t=>t.attrs.src?(()=>{var e=L(Sn);return it(e,lt(()=>t.attrs,{get id(){return t.key}}),!1,!0),ct(),e})():null,noscript:t=>(()=>{var e=L(En);return it(e,lt(()=>t.attrs),!1,!0),ct(),e})()};function Vn(t,e){let{tag:n,attrs:{key:r,...s}={key:void 0},children:a}=t;return Tn[n]({attrs:{...s,nonce:e},key:r,children:a})}function Rn(t,e,n,r="default"){return ze(async()=>{{const a=(await t.import())[r],o=(await e.inputs?.[t.src].assets()).filter(l=>l.tag==="style"||l.attrs.rel==="stylesheet");return typeof window<"u"&&Pn(o),{default:l=>[...o.map(h=>Vn(h)),y(a,l)]}}})}const et={NORMAL:0,WILDCARD:1,PLACEHOLDER:2};function zn(t={}){const e={options:t,rootNode:we(),staticRoutesMap:{}},n=r=>t.strictTrailingSlash?r:r.replace(/\/$/,"")||"/";if(t.routes)for(const r in t.routes)Nt(e,n(r),t.routes[r]);return{ctx:e,lookup:r=>Qn(e,n(r)),insert:(r,s)=>Nt(e,n(r),s),remove:r=>In(e,n(r))}}function Qn(t,e){const n=t.staticRoutesMap[e];if(n)return n.data;const r=e.split("/"),s={};let a=!1,i=null,o=t.rootNode,c=null;for(let l=0;l<r.length;l++){const h=r[l];o.wildcardChildNode!==null&&(i=o.wildcardChildNode,c=r.slice(l).join("/"));const m=o.children.get(h);if(m===void 0){if(o&&o.placeholderChildren.length>1){const g=r.length-l;o=o.placeholderChildren.find(w=>w.maxDepth===g)||null}else o=o.placeholderChildren[0]||null;if(!o)break;o.paramName&&(s[o.paramName]=h),a=!0}else o=m}return(o===null||o.data===null)&&i!==null&&(o=i,s[o.paramName||"_"]=c,a=!0),o?a?{...o.data,params:a?s:void 0}:o.data:null}function Nt(t,e,n){let r=!0;const s=e.split("/");let a=t.rootNode,i=0;const o=[a];for(const c of s){let l;if(l=a.children.get(c))a=l;else{const h=Nn(c);l=we({type:h,parent:a}),a.children.set(c,l),h===et.PLACEHOLDER?(l.paramName=c==="*"?`_${i++}`:c.slice(1),a.placeholderChildren.push(l),r=!1):h===et.WILDCARD&&(a.wildcardChildNode=l,l.paramName=c.slice(3)||"_",r=!1),o.push(l),a=l}}for(const[c,l]of o.entries())l.maxDepth=Math.max(o.length-c,l.maxDepth||0);return a.data=n,r===!0&&(t.staticRoutesMap[e]=a),a}function In(t,e){let n=!1;const r=e.split("/");let s=t.rootNode;for(const a of r)if(s=s.children.get(a),!s)return n;if(s.data){const a=r.at(-1)||"";s.data=null,Object.keys(s.children).length===0&&s.parent&&(s.parent.children.delete(a),s.parent.wildcardChildNode=null,s.parent.placeholderChildren=[]),n=!0}return n}function we(t={}){return{type:t.type||et.NORMAL,maxDepth:0,parent:t.parent||null,children:new Map,data:t.data||null,paramName:t.paramName||null,wildcardChildNode:null,placeholderChildren:[]}}function Nn(t){return t.startsWith("**")?et.WILDCARD:t[0]===":"||t==="*"?et.PLACEHOLDER:et.NORMAL}const On="modulepreload",Zn=function(t){return"/_build/"+t},Ot={},K=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){let i=function(l){return Promise.all(l.map(h=>Promise.resolve(h).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=i(n.map(l=>{if(l=Zn(l),l in Ot)return;Ot[l]=!0;const h=l.endsWith(".css"),m=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${m}`))return;const g=document.createElement("link");if(g.rel=h?"stylesheet":On,h||(g.as="script"),g.crossOrigin="",g.href=l,c&&g.setAttribute("nonce",c),document.head.appendChild(g),h)return new Promise((w,f)=>{g.addEventListener("load",w),g.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function a(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return s.then(i=>{for(const o of i||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})},ke=[{page:!0,$component:{src:"src/routes/[...404].tsx?pick=default&pick=$css",build:()=>K(()=>import("./_...404_-DtbWO2TY.js"),__vite__mapDeps([0,1,2])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/[...404].tsx?pick=default&pick=$css"].output.path)},path:"/*404",filePath:"/home/claude/site/src/routes/[...404].tsx"},{page:!0,$component:{src:"src/routes/about.tsx?pick=default&pick=$css",build:()=>K(()=>import("./about-D3ih_S-X.js"),__vite__mapDeps([3,2,4,1,5,6])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/about.tsx?pick=default&pick=$css"].output.path)},path:"/about",filePath:"/home/claude/site/src/routes/about.tsx"},{page:!0,$component:{src:"src/routes/index.tsx?pick=default&pick=$css",build:()=>K(()=>import("./index-sOfvKQv9.js"),__vite__mapDeps([7,2,4,1,5,8])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/index.tsx?pick=default&pick=$css"].output.path)},path:"/",filePath:"/home/claude/site/src/routes/index.tsx"},{page:!0,$component:{src:"src/routes/publications.tsx?pick=default&pick=$css",build:()=>K(()=>import("./publications-gWm8LmIo.js"),__vite__mapDeps([9,2,1,10,11,12])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/publications.tsx?pick=default&pick=$css"].output.path)},path:"/publications",filePath:"/home/claude/site/src/routes/publications.tsx"},{page:!0,$component:{src:"src/routes/research.tsx?pick=default&pick=$css",build:()=>K(()=>import("./research-C30OFTob.js"),__vite__mapDeps([13,2,1,5,11,14])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/research.tsx?pick=default&pick=$css"].output.path)},path:"/research",filePath:"/home/claude/site/src/routes/research.tsx"},{page:!0,$component:{src:"src/routes/teaching.tsx?pick=default&pick=$css",build:()=>K(()=>import("./teaching-qu-41taQ.js"),__vite__mapDeps([15,2,1,5,11])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/teaching.tsx?pick=default&pick=$css"].output.path)},path:"/teaching",filePath:"/home/claude/site/src/routes/teaching.tsx"},{page:!0,$component:{src:"src/routes/tools.tsx?pick=default&pick=$css",build:()=>K(()=>import("./tools-DaVTztXu.js"),__vite__mapDeps([16,2,1,5,17])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/tools.tsx?pick=default&pick=$css"].output.path)},path:"/tools",filePath:"/home/claude/site/src/routes/tools.tsx"}],Bn=Dn(ke.filter(t=>t.page));function Dn(t){function e(n,r,s,a){const i=Object.values(n).find(o=>s.startsWith(o.id+"/"));return i?(e(i.children||(i.children=[]),r,s.slice(i.id.length)),n):(n.push({...r,id:s,path:s.replace(/\([^)/]+\)/g,"").replace(/\/+/g,"/")}),n)}return t.sort((n,r)=>n.path.length-r.path.length).reduce((n,r)=>e(n,r,r.path,r.path),[])}function Fn(t){return t.$HEAD||t.$GET||t.$POST||t.$PUT||t.$PATCH||t.$DELETE}zn({routes:ke.reduce((t,e)=>{if(!Fn(e))return t;let n=e.path.replace(/\([^)/]+\)/g,"").replace(/\/+/g,"/").replace(/\*([^/]*)/g,(r,s)=>`**:${s}`).split("/").map(r=>r.startsWith(":")||r.startsWith("*")?r:encodeURIComponent(r)).join("/");if(/:[^/]*\?/g.test(n))throw new Error(`Optional parameters are not supported in API routes: ${n}`);if(t[n])throw new Error(`Duplicate API routes for "${n}" found at "${t[n].route.path}" and "${e.path}"`);return t[n]={route:e},t},{})});function Wn(){function t(n){return{...n,...n.$$route?n.$$route.require().route:void 0,info:{...n.$$route?n.$$route.require().route.info:{},filesystem:!0},component:n.$component&&Rn(n.$component,globalThis.MANIFEST.client,globalThis.MANIFEST.ssr),children:n.children?n.children.map(t):void 0}}return Bn.map(t)}let Zt;const Un=()=>Zt||(Zt=Wn()),gt=t=>t*Math.PI/180,at=t=>t*180/Math.PI,V=(t,e,n)=>t+(e-t)*n,Bt=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)),jt=(t,e,n)=>{const r=Bt(e);return"#"+Bt(t).map((a,i)=>Math.round(V(a,r[i],n))).map(a=>a.toString(16).padStart(2,"0")).join("")},Dt=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,Lt=[{age:0,r:20,color:"#eecdb1"},{age:1,r:33,color:"#ebb88d"},{age:2,r:53,color:"#e29b66"},{age:3,r:88,color:"#d27a52"},{age:3.45,r:108,color:"#c4583f"},{age:3.7,r:6,color:"#fff4e6"},{age:4,r:38,color:"#fffaf2"}],Tt=3.45,pt=3.7,Vt=4,qn=[{r:262,color:"#e9dccd"},{r:196,color:"#eecdb1"},{r:134,color:"#e8a676"},{r:82,color:"#f8e0c6"}],ye=t=>1-(1-Math.max(0,(t.age-pt)/(Vt-pt)))**3,$t=t=>{const e=Math.max(1,Lt.findIndex(a=>a.age>=t.age)),[n,r]=[Lt[e-1],Lt[e]],s=(t.age-n.age)/(r.age-n.age);return[...qn.map(a=>({r:a.r*ye(t)*t.size,color:a.color})),{r:V(n.r,r.r,s)*t.size,color:jt(n.color,r.color,s)}]},Kn=(t,e)=>t.age<Tt&&e.age===Vt,Gn=(t,e)=>V(t.age,Tt,e),ut=450,ve=1050,Jn=ut+ve,Xn=t=>t<ut?V(Tt,pt,(t/ut)**3):V(pt,Vt,Math.min(1,(t-ut)/ve)),X=(t,e)=>({y:t.top+t.radius-Math.sqrt(t.radius**2-(e-t.middle)**2),slope:at(Math.asin((e-t.middle)/t.radius))}),Yn=(t,e)=>{const n=e.radius/t.radius,r=gt(t.angle-e.angle),s=n*Math.cos(r),a=n*Math.sin(r),i=t.top+t.radius,o=e.middle-s*t.middle+a*i,c=e.top+e.radius-a*t.middle-s*i;return`matrix(${[s,a,-a,s,o,c].join(",")})`},Rt=(t,e)=>(e-t+540)%360-180,tr=(t,e,n)=>{const s=n+60,a=s>=e.radius?90:at(Math.asin(s/e.radius)),i=at(t.width*.6/t.radius);return Math.abs(Rt(e.angle,t.angle))<a+i},Ft=(t,e,n)=>({x:V(t.x,e.x,n),y:V(t.y,e.y,n),r:V(t.r,e.r,n)}),er=(t,e,n)=>({width:e.width,height:V(t.height,e.height,n),radius:t.radius*(e.radius/t.radius)**n,middle:V(t.middle,e.middle,n),top:V(t.top,e.top,n),angle:t.angle+Rt(t.angle,e.angle)*n,sun:Ft(t.sun,e.sun,n),star:{x:V(t.star.x,e.star.x,n),y:V(t.star.y,e.star.y,n),age:V(t.star.age,e.star.age,n),size:V(t.star.size,e.star.size,n)},moon:Ft(t.moon,e.moon,n),sky:jt(t.sky,e.sky,n),ground:jt(t.ground,e.ground,n)}),xe=(t,e)=>Math.min(1700,900+6*Math.abs(Rt(t.angle,e.angle))),nr=(t,e,n,r)=>{const s=xe(t,e),a=Kn(t.star,e.star),i=performance.now();let o=0;const c=l=>{const h=Math.max(0,l-i);if(h>=s+(a?Jn:0))return r();const m=Math.min(1,h/s),g=er(t,e,Dt(m));a&&(g.star.age=m<1?Gn(t.star,Dt(m)):Xn(h-s)),n(g,m),o=requestAnimationFrame(c)};return n(t,0),o=requestAnimationFrame(c),()=>cancelAnimationFrame(o)},rr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -30 40 35" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A guitar amplifier -->
  <path d="M-13 -21H13V0H-13Z" fill="#26292b" stroke-width="2.4" />
  <path d="M-5 -22C-5 -26 5 -26 5 -22" stroke-width="2" />
  <path d="M-10.5 -13.5H10.5V-2H-10.5Z" fill="#8b9390" stroke="none" />
  <path d="M-7 -13.5V-2M-3.5 -13.5V-2M0 -13.5V-2M3.5 -13.5V-2M7 -13.5V-2" stroke-width=".9" />
  <path d="M-9 -17.5H-8.9M-5 -17.5H-4.9M-1 -17.5H-0.9" stroke="#c3c9c6" stroke-width="2.2" />
  <path d="M9 -17.5H9.1" stroke="#e2935c" stroke-width="2.6" />
</svg>
`,sr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-45 -70 90 80" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A blackboard, with a path that avoids a broken link -->
  <path d="M-30 0L-24 -20M30 0L24 -20" stroke-width="3.6" />
  <rect x="-36" y="-62" width="72" height="44" rx="2.5" fill="#26292b" stroke="none" />
  <path d="M-24 -30L-6 -50L10 -34L24 -52" stroke="#f7f7f5" stroke-width="2" />
  <path d="M-24 -30L10 -34" stroke="#8b9390" stroke-width="1.6" stroke-dasharray="2.5 3.5" />
  <circle cx="-24" cy="-30" r="3.4" fill="#f7f7f5" stroke-width="1" />
  <circle cx="-6" cy="-50" r="3.4" fill="#f7f7f5" stroke-width="1" />
  <circle cx="10" cy="-34" r="3.4" fill="#f7f7f5" stroke-width="1" />
  <circle cx="24" cy="-52" r="3.4" fill="#e2935c" stroke-width="1" />
</svg>
`,ar=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 -30 30 35" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A campfire -->
  <path d="M-9 1L9 -3M-9 -3L9 1" stroke-width="3.6" />
  <g transform="translate(0 -4)">
    <g class="flame">
      <path transform="translate(0 4)" d="M0 -4C-8 -4 -9 -11 -5 -16C-4 -13.5 -2.5 -13 -2 -14C-3 -19 0 -23 2 -26C2 -21 8 -17 8 -11C8 -7 5 -4 0 -4Z" fill="#e2935c" stroke="none" />
    </g>
  </g>
  <g transform="translate(0 -4)">
    <g class="flame two">
      <path transform="translate(0 4)" d="M0.5 -4C-3 -4 -4 -7.5 -2 -10C-1 -9 0 -10 0.5 -13C2 -10.5 4.5 -9.5 4.5 -7.5C4.5 -5.5 3 -4 0.5 -4Z" fill="#eecdb1" stroke="none" />
    </g>
  </g>
</svg>
`,or=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-45 -150 90 160" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A Chappe tower, whose arms send messages from afar -->
  <path d="M-15 3L-14 -46H14L15 3Z" fill="#26292b" stroke="none" />
  <path d="M-19 -45H19L0 -61Z" fill="#26292b" stroke="none" />
  <path d="M-4.5 -31h9v11h-9z" fill="#e2935c" stroke="none" />
  <path d="M0 -56V-116" stroke-width="4.5" />
  <path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke-width="2.2" />
  <g transform="translate(0 -115)">
    <path d="M-33 0H33" stroke-width="6" />
    <path d="M-33 0V-25M33 0V-25" stroke-width="5" />
  </g>
</svg>
`,ir=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -20 20 25">
  <!-- The fire of a beacon -->
  <path d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.5 -1 3 0 0 0Z" fill="#e2935c" />
</svg>
`,lr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -100 70 110" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A flag planted in the ground -->
  <path d="M0 3V-92" stroke-width="4" />
  <path d="M2 -89C14 -97 24 -81 36 -87C44 -91 48 -91 52 -89V-59C46 -61 42 -60 36 -57C24 -51 14 -67 2 -59Z" fill="#e2935c" stroke-width="3.6" />
</svg>
`,cr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -55 80 60" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- Someone playing the electric guitar -->
  <path d="M-12 -4H7" stroke-width="7" />
  <path d="M-2 -11L13 -14L15 0" stroke-width="5" />
  <path d="M-3 -12L-3 -27" stroke-width="10" />
  <path d="M-4 -13C-13 -14 -9 1 -16 0.5C-20 0 -19 -8 -24 -8" stroke-width="1.5" />
  <circle cx="-1" cy="-40" r="6.4" fill="#26292b" stroke="none" />
  <path d="M-1 -28L10 -23L22 -25.5" stroke-width="3.4" />
  <g transform="translate(7 -17.5) rotate(-30) scale(1.18)">
    <path d="M6 0H28" stroke-width="2.8" />
    <path d="M28 -1.8L36 -4V0.5L28 1.8Z" fill="#26292b" stroke-width="1.2" />
    <path d="M-11 0C-11 -6.5 -6 -8.5 -2 -6.2C1 -5 3 -8.5 8 -8C6.5 -5.5 6 -3.5 7 -1.8V1.8C6 3.5 6.5 5 7 7C3 7.5 1 5 -2 6.2C-6 8.5 -11 6.5 -11 0Z" fill="#e2935c" stroke-width="2" />
    <path d="M-5.5 -2.3V2.3M0 -2.3V2.3" stroke-width="1.7" />
  </g>
  <path d="M-6 -27L-9 -18L1 -14.5" stroke-width="3.4" />
</svg>
`,hr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -60 75 70" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- Someone with a wrench: the right tool -->
  <path d="M-3.5 0L-2 -17M5 0L2 -17" stroke-width="5" />
  <path d="M0 -19V-30" stroke-width="10" />
  <path d="M3 -31L12 -30L20 -26M3 -29L10 -23L18 -22" stroke-width="3.4" />
  <circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none" />
  <path d="M12 -20L34 -29" stroke="#e2935c" stroke-width="4.6" />
  <path d="M41.5 -36.5A6 6 0 1 0 44 -29.5" stroke="#e2935c" stroke-width="4.6" />
</svg>
`,dr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -90 50 100" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A router that sleeps to save energy -->
  <path d="M-11.5 3V-38H11.5V3Z" fill="#26292b" stroke="none" />
  <rect x="-7" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-7" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-7" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.5" />
  <rect x="-7" y="-7" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <path transform="translate(2 -52) scale(0.8)" d="M0 0H7L0 8.5H7" stroke-width="2.37" opacity="1" />
  <path transform="translate(8 -64) scale(1)" d="M0 0H7L0 8.5H7" stroke-width="1.9" opacity="0.7" />
  <path transform="translate(3 -78) scale(1.25)" d="M0 0H7L0 8.5H7" stroke-width="1.52" opacity="0.4" />
</svg>
`,ur=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -50 50 60" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A router at work -->
  <path d="M-11.5 3V-38H11.5V3Z" fill="#26292b" stroke="none" />
  <rect x="-7" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="4" y="-32" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-1.5" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-7" y="-20" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="4" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
</svg>
`,fr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -50 55 60" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A router, with a bolt for the wrench -->
  <path d="M-12 -29H-19" stroke-width="4" />
  <path d="M-11.5 3V-38H11.5V3Z" fill="#26292b" stroke="none" />
  <rect x="-7" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="4" y="-32" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-1.5" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-7" y="-20" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <rect x="4" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
</svg>
`,gr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -60 80 70" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A router that did not need any water -->
  <path d="M-11.5 3V-38H11.5V3Z" fill="#26292b" stroke="none" />
  <rect x="-7" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-32" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-7" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-26" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-7" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="-1.5" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <rect x="4" y="-20" width="3.2" height="3.2" fill="#54504f" stroke="none" />
  <path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.5" />
  <rect x="-7" y="-7" width="3.2" height="3.2" fill="#e2935c" stroke="none" />
  <path d="M16 -36L23 -40L20 -46L27 -51M17 -22L24 -23L25 -29L32 -31M-16 -20L-22 -18L-23 -12L-29 -10" stroke="#e2935c" stroke-width="2.4" />
</svg>
`,pr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-35 -85 50 95" fill="none" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round">
  <!-- A lamp that takes you home -->
  <path d="M0 3V-62C0 -74 -17 -74 -17 -63" stroke-width="3.6" />
  <path d="M-6 3H6" stroke-width="4" />
  <path d="M-22 -58H-12L-13.5 -43H-20.5Z" fill="#e2935c" stroke-width="2.2" />
  <path d="M-23 -58L-17 -63.5L-11 -58Z" fill="#1f2225" stroke-width="1.6" />
</svg>
`,mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -85 70 95" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A student at a desk, less interested -->
  <path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.6" />
  <path d="M27 -13H36M31.5 -13V0" stroke-width="3.4" />
  <path d="M31 -16L18 -17L17 0H13" stroke-width="5" />
  <path d="M31 -17L20 -28" stroke-width="10" />
  <path d="M20 -28L10 -25H-6" stroke-width="3.4" />
  <circle cx="7" cy="-31" r="6.4" fill="#26292b" stroke="none" />
  <path transform="translate(3 -51) scale(0.7)" d="M0 0H7L0 8.5H7" stroke-width="2.71" opacity="1" />
  <path transform="translate(8 -63) scale(0.9)" d="M0 0H7L0 8.5H7" stroke-width="2.11" opacity="0.7" />
  <path transform="translate(4 -77) scale(1.15)" d="M0 0H7L0 8.5H7" stroke-width="1.65" opacity="0.4" />
</svg>
`,wr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -65 70 75" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A student at a desk, with a question -->
  <path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.6" />
  <path d="M27 -13H36M31.5 -13V0" stroke-width="3.4" />
  <path d="M31 -16L18 -17L17 0H13" stroke-width="5" />
  <path d="M-12 -24.5H-1" stroke-width="2.6" />
  <path d="M31 -17L30 -32" stroke-width="10" />
  <path d="M29 -32L18 -25L6 -25M31 -32L36 -44L33 -57" stroke-width="3.4" />
  <circle cx="27" cy="-45" r="6.4" fill="#26292b" stroke="none" />
</svg>
`,kr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -45 50 50" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- A student sitting on the ground with a laptop -->
  <path d="M6 -4L-5 -15L-12 0" stroke-width="5" />
  <path d="M7 -6L9 -20" stroke-width="10" />
  <path d="M8 -20L3 -14L-5 -19" stroke-width="3.4" />
  <circle cx="7" cy="-33" r="6.4" fill="#26292b" stroke="none" />
  <path d="M-15 -20.5H-3" stroke-width="2.6" />
  <path d="M-15 -20.5L-20 -31" stroke-width="2.6" />
</svg>
`,yr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-35 -60 70 70" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- Someone pointing at the board on their left -->
  <path d="M-3.5 0L-2 -17M5 0L2 -17" stroke-width="5" />
  <path d="M0 -19V-30" stroke-width="10" />
  <path d="M-3 -31L-13 -35L-24 -42M3 -31L10 -24L4 -18" stroke-width="3.4" />
  <circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none" />
</svg>
`,vr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -50 40 55" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- The legs of the telescope -->
  <path d="M0 -45L-12 0M0 -45L12 0M0 -45V-3" stroke-width="2.6" />
</svg>
`,xr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-25 -15 65 30" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- The tube of the telescope, that turns around 0 0 -->
  <path d="M-21 -3H-8V3H-21ZM-9 -4.6H26V4.6H-9ZM24 -6.2H32V6.2H24Z" fill="#26292b" stroke="none" />
  <path d="M-2 -7.5H10" stroke-width="2" />
</svg>
`,br=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -60 45 70" fill="none" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round">
  <!-- Someone reaching for the lamp -->
  <path d="M-3.5 0L-2 -17M5 0L2 -17" stroke-width="5" />
  <path d="M0 -19V-30" stroke-width="10" />
  <path d="M-3 -31L-10 -24L-4 -18M3 -31L10 -30L15 -37" stroke-width="3.4" />
  <circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none" />
</svg>
`,Mr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 -65 90 75" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round">
  <!-- Someone with a watering can: the wrong tool -->
  <path d="M-3.5 0L-2 -17M5 0L2 -17" stroke-width="5" />
  <path d="M0 -19V-30" stroke-width="10" />
  <path d="M3 -31L12 -35L20 -42M-3 -31L-10 -24L-4 -18" stroke-width="3.4" />
  <circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none" />
  <g transform="translate(24 -47) rotate(28)">
    <path d="M-8 -6H7L8 8H-9Z" fill="#e2935c" stroke-width="2.4" />
    <path d="M-8 -4C-18 -8 -16 8 -9 6" stroke-width="2.4" />
    <path d="M8 5L20 -5M17 -9L23 -1" stroke-width="3" />
  </g>
  <path d="M52 -50L55 -45M49 -44L52 -39M57 -47L60 -42" stroke="#8b9390" stroke-width="1.8" />
</svg>
`,Lr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
  <!-- 1794: a Chappe tower, half behind the horizon -->
  <g transform="translate(82 654.9) rotate(-10.32) scale(1.2)">
    <path d="M-16 38L-14 -46H14L16 38Z" fill="#26292b" />
    <path d="M-19 -45H19L0 -61Z" fill="#26292b" />
    <path d="M-4.5 -31h9v11h-9z" fill="#e2935c" />
    <path d="M0 -56V-116" stroke="#26292b" stroke-width="4.5" />
    <path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke="#26292b" stroke-width="2.2" />
    <g transform="translate(0 -115)" stroke="#26292b" stroke-linecap="round">
      <g class="beam" style="animation-delay: -24s">
        <path d="M-33 0H33" stroke-width="6" />
        <g transform="translate(-33 0)">
          <path class="arm1" style="transform: rotate(-90deg); animation-delay: -24s" d="M0 0H25" stroke-width="5" />
        </g>
        <g transform="translate(33 0)">
          <path class="arm2" style="transform: rotate(-90deg); animation-delay: -24s" d="M0 0H25" stroke-width="5" />
        </g>
      </g>
      <circle r="4.5" fill="#26292b" stroke="none" />
    </g>
  </g>
</svg>
`,$r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720">
  <!-- Cables of the sleeping router and of the burning one: nothing goes through -->
  <path d="M707.8 440.4L709.1 469.4Q710 490.1 730.6 489.4A1156 1156 0 0 1 755.8 489Q776.5 489.1 776.8 468.4L777.2 439.4" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <path d="M791 439.6L790.3 468.7Q789.8 489.4 810.5 490.1A1156 1156 0 0 1 855.2 492.9Q875.8 494.8 877.9 474.2L880.8 445.3" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <path d="M892.4 446.5L889.2 475.4Q886.9 496 907.5 498.4A1156 1156 0 0 1 1021.9 519.1Q1042.1 523.9 1047.1 503.9L1054.2 475.7" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <!-- Cables in use -->
  <path d="M606.5 449.1L608.9 468Q611.5 488.5 632.1 486A1166 1166 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <path d="M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116 1116 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <path d="M698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086 1086 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <path d="M1073.3 480.7L1068.3 499.1Q1062.9 519 1082.9 524.6A1166 1166 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" />
  <!-- 1866: the pneumatic tube and its capsule -->
  <path d="M516.3 470L512.3 450.9M556.9 462.3L553.6 443" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4" />
  <path d="M475.8 459A1219.5 1219.5 0 0 1 579 439" fill="none" stroke="#26292b" stroke-linecap="butt" stroke-linejoin="round" stroke-width="21.3" />
  <path d="M475.8 459A1219.5 1219.5 0 0 1 579 439" fill="none" stroke="#f7f7f5" stroke-linecap="butt" stroke-linejoin="round" stroke-width="15.6" />
  <clipPath id="d-tube1280">
    <path d="M454.6 453.6A1229.9 1229.9 0 0 1 594 426.4L596.8 446.9A1209.2 1209.2 0 0 0 459.7 473.7Z" />
  </clipPath>
  <g clip-path="url(#d-tube1280)">
    <g class="packet" data-path="M409.6 476.9A1219.5 1219.5 0 0 1 686.5 427.7" data-trip="3" data-ahead="0">
      <g transform="scale(1.15)">
        <path d="M-17 -3.2H-25M-17 0H-31M-17 3.2H-25" stroke="#8d9592" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <rect x="-9" y="-3.8" width="18" height="7.6" fill="#e2935c" stroke="#26292b" stroke-width="1.5" />
        <path d="M-9 -5V5M9 -5V5" stroke="#26292b" stroke-width="3.6" stroke-linecap="round" />
      </g>
    </g>
  </g>
  <path d="M514.9 463.3L509.8 438.5M555.8 455.5L551.5 430.6" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4" />
  <!-- The pressure gauge of the tube -->
  <g transform="translate(531 436.6) rotate(-10.73) scale(1.15)">
    <path d="M0 1V-6" stroke="#26292b" stroke-width="3.2" />
    <circle cy="-13" r="8" fill="#f7f7f5" stroke="#26292b" stroke-width="2.6" />
    <path d="M-4.6 -10.5A5.2 5.2 0 0 1 -3.7 -16.7M4.6 -10.5A5.2 5.2 0 0 0 3.7 -16.7" stroke="#8d9592" stroke-width="1.2" fill="none" />
    <g transform="translate(0 -13)">
      <path class="needle" d="M0 0L3.6 -3.6" stroke="#c9682f" stroke-width="2" stroke-linecap="round" />
    </g>
    <circle cy="-13" r="1.5" fill="#26292b" />
  </g>
  <!-- 1845: the telegraph wire, and its poles -->
  <path d="M286 542.6L241.8 439.7Q337.2 432.5 432.7 368.3L462 482.6" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" />
  <g transform="translate(286 542.6) rotate(-23.27)">
    <path d="M0 2.3V-112" stroke="#26292b" stroke-width="6.3" />
    <path d="M-17.2 -94.1H17.2" stroke="#26292b" stroke-width="4.6" />
    <path d="M-14.9 -94.1v-8M14.9 -94.1v-8" stroke="#26292b" stroke-width="4.6" />
    <circle cy="-112" r="5.3" fill="#26292b" />
  </g>
  <g transform="translate(462 482.6) rotate(-14.38)">
    <path d="M0 2.3V-118" stroke="#26292b" stroke-width="6.3" />
    <path d="M-17.2 -99.1H17.2" stroke="#26292b" stroke-width="4.6" />
    <path d="M-14.9 -99.1v-8M14.9 -99.1v-8" stroke="#26292b" stroke-width="4.6" />
    <circle cy="-118" r="5.3" fill="#26292b" />
  </g>
  <!-- The telescope that reads the Chappe tower -->
  <g transform="translate(261.7 528.8) rotate(-177.3) scale(1.15)" fill="#26292b">
    <path d="M0 -2.2H22V2.2H0ZM20 -3.3H38V3.3H20ZM36 -4.6H40.5V4.6H36Z" />
  </g>
  <!-- The telegraph stations -->
  <g transform="translate(286 542.6) rotate(-23.27) scale(1.15)">
    <path d="M-20 5V-21H20V5Z" fill="#26292b" />
    <path d="M-25 -20H25L17 -31H-17Z" fill="#26292b" />
    <path d="M-12 -14h8v9h-8z" fill="#e2935c" />
    <path d="M4 -14h8v9h-8z" fill="#e2935c" />
  </g>
  <g transform="translate(462 482.6) rotate(-14.38) scale(1.15)">
    <path d="M-20 5V-21H20V5Z" fill="#26292b" />
    <path d="M-25 -20H25L17 -31H-17Z" fill="#26292b" />
    <path d="M-12 -14h8v9h-8z" fill="#e2935c" />
    <path d="M4 -14h8v9h-8z" fill="#e2935c" />
  </g>
  <!-- The sleeping router -->
  <g transform="translate(812 446.1) rotate(2.48) scale(1.4)">
    <rect x="-31" y="-13.5" width="44" height="15" rx="1.8" fill="#26292b" />
    <rect x="-27" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-27" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-22" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-22" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-17" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-17" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <path d="M-9 -9V-2M-5 -9V-2" stroke="#c3c9c6" stroke-width="1.3" />
    <rect class="lamp" style="animation-duration: 5s" x="-27" y="-10" width="2.8" height="2.8" fill="#e2935c" />
    <path class="zz" style="animation-delay: -0s" transform="translate(-25 -24) scale(0.65)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="2.92" stroke-linecap="round" stroke-linejoin="round" />
    <path class="zz" style="animation-delay: -1s" transform="translate(-29 -34) scale(0.85)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="2.24" stroke-linecap="round" stroke-linejoin="round" />
    <path class="zz" style="animation-delay: -2s" transform="translate(-26 -47) scale(1.1)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="1.73" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <!-- Someone sitting on it, with a marshmallow -->
  <g transform="translate(812 446.1) rotate(4.16) scale(1.4)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M0 -13L13 -17L16 0H20" stroke-width="5" />
    <path d="M0 -15L-1 -30" stroke-width="10" />
    <path d="M0 -30L9 -24L17 -30" stroke-width="3.4" />
    <path d="M14 -28L41 -46" stroke-width="1.5" />
    <rect x="37" y="-50.5" width="8" height="6.5" rx="2.2" fill="#fff8ec" stroke-width="1.4" transform="rotate(-28 41 -47)" />
    <circle cx="1" cy="-43" r="6.4" fill="#26292b" stroke="none" />
  </g>
  <!-- Messages on their way to the second sun -->
  <g class="packet" data-path="M1202.1 471.6L1124.1 210.3" data-trip="12" data-ahead="0" data-end-size="0.2">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <g class="packet" data-path="M1202.1 471.6L1124.1 210.3" data-trip="12" data-ahead="3" data-end-size="0.2">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <g class="packet" data-path="M1202.1 471.6L1124.1 210.3" data-trip="12" data-ahead="6" data-end-size="0.2">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <!-- The dish of the antenna -->
  <g transform="translate(1202.1 471.6) rotate(-16.63) scale(1.38)">
    <path d="M-15 -9L0 -33L15 -9" fill="none" stroke="#26292b" stroke-width="2.2" stroke-linejoin="round" />
    <path d="M-29 -13Q-24 4 0 4T29 -13Q0 -5 -29 -13Z" fill="#26292b" stroke="#26292b" stroke-width="2" stroke-linejoin="round" />
    <circle cy="-33" r="3.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <!-- Morse code, painted along the wire -->
  <g class="morse" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8.51 66.69 0.01 10.12 8.51 80.25 0.01 10.12 0.01 65.87 0.01 10.12 8.51 10.12 8.51 10.12 0.01 52.31 0.01 10.12 8.51 10.12" stroke-dashoffset="3354.45" data-trip="12">
    <path d="M274.6 516.2L241.8 439.7Q337.2 432.5 432.7 368.3L454.9 454.7" stroke="#26292b" stroke-width="8.05" />
    <path d="M274.6 516.2L241.8 439.7Q337.2 432.5 432.7 368.3L454.9 454.7" stroke="#e2935c" stroke-width="4.83" />
  </g>
  <!-- Packets on the network -->
  <g class="packet" data-path="M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116 1116 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3L1073.3 480.7L1068.3 499.1Q1062.9 519 1082.9 524.6A1166 1166 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" data-trip="12" data-ahead="-0.01">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <g class="packet" data-path="M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116 1116 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3L1073.3 480.7L1068.3 499.1Q1062.9 519 1082.9 524.6A1166 1166 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" data-trip="12" data-ahead="2.99">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <g class="packet" data-path="M606.5 449.1L608.9 468Q611.5 488.5 632.1 486A1166 1166 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3L698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086 1086 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479L1073.3 480.7L1068.3 499.1Q1062.9 519 1082.9 524.6A1166 1166 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" data-trip="12" data-ahead="-1.81">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <g class="packet" data-path="M606.5 449.1L608.9 468Q611.5 488.5 632.1 486A1166 1166 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3L698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086 1086 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479L1073.3 480.7L1068.3 499.1Q1062.9 519 1082.9 524.6A1166 1166 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" data-trip="12" data-ahead="1.19">
    <rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <!-- The foot of the antenna -->
  <g transform="translate(1194 526.2) rotate(8.48) scale(1.38)">
    <path d="M-13 9L-4 -36H4L13 9Z" fill="#26292b" />
  </g>
  <!-- A router that hides, and shows up under the pointer -->
  <g class="hidden-router" transform="translate(897.6 567.7) rotate(7.28) scale(0.97) translate(0 17)">
    <path d="M-11.5 5V-38H11.5V5Z" fill="#26292b" />
    <rect class="lamp" style="animation-delay: -4.1s" x="-7" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -5.33s" x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -4.51s" x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -5.74s" x="-1.5" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.97s" x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.15s" x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -7.38s" x="4" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
  </g>
  <!-- 1973: an early computer -->
  <g transform="rotate(-7.76 598 456)">
    <g transform="translate(598 459.4) scale(1.3)">
      <path d="M-1.5 0V-46H1V0Z" fill="#d5d8d6" />
      <path d="M-18.5 0V-46H-1V0ZM0.5 0V-46H18.5V0Z" fill="#26292b" />
      <circle cx="-10" cy="-38" r="5" fill="#f7f7f5" />
      <circle cx="-10" cy="-38" r="1.6" fill="#26292b" />
      <circle cx="-10" cy="-25" r="5" fill="#f7f7f5" />
      <circle cx="-10" cy="-25" r="1.6" fill="#26292b" />
      <path d="M-15 -12H-5M3 -12H16M3 -8H16" stroke="#c3c9c6" stroke-width="1.5" />
      <rect class="lamp" style="animation-delay: -2.05s" x="2.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.28s" x="7.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.51s" x="12.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.69s" x="7.6" y="-34.8" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.92s" x="12.6" y="-34.8" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -2.87s" x="2.6" y="-28.6" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -5.33s" x="12.6" y="-28.6" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.28s" x="2.6" y="-22.4" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.51s" x="7.6" y="-22.4" width="3" height="3" fill="#e2935c" />
    </g>
  </g>
  <!-- A router -->
  <g transform="translate(700 446.5) rotate(-2.87) scale(1.15)">
    <path d="M-11.5 5V-38H11.5V5Z" fill="#26292b" />
    <rect class="lamp" style="animation-delay: -2.05s" x="-7" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -3.28s" x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -4.51s" x="4" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -3.69s" x="-1.5" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -4.92s" x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -2.87s" x="-7" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -5.33s" x="4" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
  </g>
  <!-- The burning router -->
  <g transform="translate(886 451.6) rotate(6.03) scale(1.21)">
    <g transform="rotate(9)">
      <g transform="translate(0 -27) scale(1.18)">
        <path class="fire" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#fff1dc" />
        <g transform="translate(1 4) scale(.46)">
          <path class="fire" style="animation-delay: -.8s" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#e2935c" />
        </g>
      </g>
      <path d="M-11.5 7V-24L-7.5 -26L-4 -24.5L1 -30L5 -28.5L11.5 -34V7Z" fill="#26292b" />
      <path d="M-7 -20h3.2v3.2h-3.2zM-1.5 -20h3.2v3.2h-3.2zM4 -20h3.2v3.2h-3.2zM-7 -14h3.2v3.2h-3.2zM-1.5 -14h3.2v3.2h-3.2zM4 -14h3.2v3.2h-3.2z" fill="#6b6462" />
      <path d="M-7 -5H7M-7 -1H7" stroke="#c3c9c6" stroke-width="1.5" />
    </g>
  </g>
  <!-- The last router -->
  <g transform="translate(1062 483.6) rotate(14.58) scale(1.15)">
    <path d="M-11.5 5V-38H11.5V5Z" fill="#26292b" />
    <rect class="lamp" style="animation-delay: -9.43s" x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -10.66s" x="4" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -8.61s" x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -11.07s" x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -9.02s" x="-7" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -10.25s" x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
  </g>
</svg>
`,_r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 545">
  <!-- 1794: a Chappe tower, half behind the horizon -->
  <g transform="translate(33 452) rotate(-7.47) scale(0.6)">
    <path d="M-16 38L-14 -46H14L16 38Z" fill="#26292b" />
    <path d="M-19 -45H19L0 -61Z" fill="#26292b" />
    <path d="M-4.5 -31h9v11h-9z" fill="#e2935c" />
    <path d="M0 -56V-116" stroke="#26292b" stroke-width="4.5" />
    <path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke="#26292b" stroke-width="2.2" />
    <g transform="translate(0 -115)" stroke="#26292b" stroke-linecap="round">
      <g class="beam" style="animation-delay: -24s">
        <path d="M-33 0H33" stroke-width="6" />
        <g transform="translate(-33 0)">
          <path class="arm1" style="transform: rotate(-90deg); animation-delay: -24s" d="M0 0H25" stroke-width="5" />
        </g>
        <g transform="translate(33 0)">
          <path class="arm2" style="transform: rotate(-90deg); animation-delay: -24s" d="M0 0H25" stroke-width="5" />
        </g>
      </g>
      <circle r="4.5" fill="#26292b" stroke="none" />
    </g>
  </g>
</svg>
`,Hr=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 545">
  <!-- Cables of the sleeping router and of the burning one: nothing goes through -->
  <path d="M177.3 410.1L179.4 434.3Q180.1 443.4 189.3 442.8A400 400 0 0 1 191.3 442.6Q200.5 442.2 200.2 433L199.4 408.7" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <path d="M206.4 408.6L206.8 429.5Q207 442.1 219.6 442A400 400 0 0 1 240 442.8Q252.6 443.9 253.8 431.3L255.8 410.5" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <path d="M262.9 411.3L260.5 432Q259.1 444.6 271.6 446.2A400 400 0 0 1 290.1 449.3Q302.5 451.9 305.3 439.6L309.9 419.2" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <!-- Cables in use -->
  <path d="M171 410.6L175.2 453.3Q176.5 465.9 189 464.8A378 378 0 0 1 289 471.5Q301.3 474.2 304.2 462L314.1 420.2" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <path d="M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350 350 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <path d="M321.2 422L317.1 437.7Q314.4 448.6 325.2 451.5A406 406 0 0 1 328.9 452.6Q339.6 455.9 343 445.2L348.1 429.8" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" />
  <!-- 1866: the pneumatic tube and its capsule -->
  <path d="M156.8 415.8L155.2 404" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" />
  <path d="M145.4 405.5A441.9 441.9 0 0 1 160.8 403.3" fill="none" stroke="#26292b" stroke-linecap="butt" stroke-linejoin="round" stroke-width="12.9" />
  <path d="M145.4 405.5A441.9 441.9 0 0 1 160.8 403.3" fill="none" stroke="#f7f7f5" stroke-linecap="butt" stroke-linejoin="round" stroke-width="9.5" />
  <clipPath id="p-tube390">
    <path d="M132.7 401.2A448.2 448.2 0 0 1 170.2 395.9L171.5 408.5A435.6 435.6 0 0 0 135 413.6Z" />
  </clipPath>
  <g clip-path="url(#p-tube390)">
    <g class="packet" data-path="M121 410A441.9 441.9 0 0 1 195.1 400.5" data-trip="3" data-ahead="0">
      <g transform="scale(0.7)">
        <path d="M-17 -3.2H-25M-17 0H-31M-17 3.2H-25" stroke="#8d9592" stroke-width="1.5" stroke-linecap="round" fill="none" />
        <rect x="-9" y="-3.8" width="18" height="7.6" fill="#e2935c" stroke="#26292b" stroke-width="1.5" />
        <path d="M-9 -5V5M9 -5V5" stroke="#26292b" stroke-width="3.6" stroke-linecap="round" />
      </g>
    </g>
  </g>
  <path d="M156.2 411.7L154.2 396.4" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1" />
  <!-- 1845: the telegraph wire, and its poles -->
  <path d="M88 430.9L66.9 362Q94.4 360.4 121.9 342.4L136 419.1" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" />
  <g transform="translate(88 430.9) rotate(-17.04)">
    <path d="M0 1.4V-72" stroke="#26292b" stroke-width="3.8" />
    <path d="M-10.5 -60.5H10.5" stroke="#26292b" stroke-width="2.8" />
    <path d="M-9.1 -60.5v-4.9M9.1 -60.5v-4.9" stroke="#26292b" stroke-width="2.8" />
    <circle cy="-72" r="3.2" fill="#26292b" />
  </g>
  <g transform="translate(136 419.1) rotate(-10.45)">
    <path d="M0 1.4V-78" stroke="#26292b" stroke-width="3.8" />
    <path d="M-10.5 -65.5H10.5" stroke="#26292b" stroke-width="2.8" />
    <path d="M-9.1 -65.5v-4.9M9.1 -65.5v-4.9" stroke="#26292b" stroke-width="2.8" />
    <circle cy="-78" r="3.2" fill="#26292b" />
  </g>
  <!-- The telescope that reads the Chappe tower -->
  <g transform="translate(74.1 422.2) rotate(-142.2) scale(0.7)" fill="#26292b">
    <path d="M0 -2.2H22V2.2H0ZM20 -3.3H38V3.3H20ZM36 -4.6H40.5V4.6H36Z" />
  </g>
  <!-- The telegraph stations -->
  <g transform="translate(88 430.9) rotate(-17.04) scale(0.7)">
    <path d="M-20 5V-21H20V5Z" fill="#26292b" />
    <path d="M-25 -20H25L17 -31H-17Z" fill="#26292b" />
    <path d="M-12 -14h8v9h-8z" fill="#e2935c" />
    <path d="M4 -14h8v9h-8z" fill="#e2935c" />
  </g>
  <g transform="translate(136 419.1) rotate(-10.45) scale(0.7)">
    <path d="M-20 5V-21H20V5Z" fill="#26292b" />
    <path d="M-25 -20H25L17 -31H-17Z" fill="#26292b" />
    <path d="M-12 -14h8v9h-8z" fill="#e2935c" />
    <path d="M4 -14h8v9h-8z" fill="#e2935c" />
  </g>
  <!-- The sleeping router -->
  <g transform="translate(213 412) rotate(-0.13) scale(0.85)">
    <rect x="-31" y="-13.5" width="44" height="15" rx="1.8" fill="#26292b" />
    <rect x="-27" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-27" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-22" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-22" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-17" y="-10" width="2.8" height="2.8" fill="#6b6462" />
    <rect x="-17" y="-5" width="2.8" height="2.8" fill="#6b6462" />
    <path d="M-9 -9V-2M-5 -9V-2" stroke="#c3c9c6" stroke-width="1.3" />
    <rect class="lamp" style="animation-duration: 5s" x="-27" y="-10" width="2.8" height="2.8" fill="#e2935c" />
    <path class="zz" style="animation-delay: -0s" transform="translate(-25 -24) scale(0.65)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="2.92" stroke-linecap="round" stroke-linejoin="round" />
    <path class="zz" style="animation-delay: -1s" transform="translate(-29 -34) scale(0.85)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="2.24" stroke-linecap="round" stroke-linejoin="round" />
    <path class="zz" style="animation-delay: -2s" transform="translate(-26 -47) scale(1.1)" d="M0 0H7L0 8.5H7" fill="none" stroke="#26292b" stroke-width="1.73" stroke-linecap="round" stroke-linejoin="round" />
  </g>
  <!-- Someone sitting on it, with a marshmallow -->
  <g transform="translate(213 412) rotate(2.71) scale(0.85)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M0 -13L13 -17L16 0H20" stroke-width="5" />
    <path d="M0 -15L-1 -30" stroke-width="10" />
    <path d="M0 -30L9 -24L17 -30" stroke-width="3.4" />
    <path d="M14 -28L41 -46" stroke-width="1.5" />
    <rect x="37" y="-50.5" width="8" height="6.5" rx="2.2" fill="#fff8ec" stroke-width="1.4" transform="rotate(-28 41 -47)" />
    <circle cx="1" cy="-43" r="6.4" fill="#26292b" stroke="none" />
  </g>
  <!-- Messages on their way to the second sun -->
  <g class="packet" data-path="M351.2 399.8L327.7 237.6" data-trip="12" data-ahead="0" data-end-size="0.2">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <g class="packet" data-path="M351.2 399.8L327.7 237.6" data-trip="12" data-ahead="3" data-end-size="0.2">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <g class="packet" data-path="M351.2 399.8L327.7 237.6" data-trip="12" data-ahead="6" data-end-size="0.2">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <!-- The dish of the antenna -->
  <g transform="translate(351.2 399.8) rotate(-8.26) scale(0.84)">
    <path d="M-15 -9L0 -33L15 -9" fill="none" stroke="#26292b" stroke-width="2.2" stroke-linejoin="round" />
    <path d="M-29 -13Q-24 4 0 4T29 -13Q0 -5 -29 -13Z" fill="#26292b" stroke="#26292b" stroke-width="2" stroke-linejoin="round" />
    <circle cy="-33" r="3.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8" />
  </g>
  <!-- Morse code, painted along the wire -->
  <g class="morse" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.01 74.68 0.01 6.16 0.01 6.16 0.01 6.16 0.01 74.68 0.01 6.16" stroke-dashoffset="1524.27" data-trip="6">
    <path d="M82.9 414.1L66.9 362Q94.4 360.4 121.9 342.4L132.8 401.9" stroke="#26292b" stroke-width="4.9" />
    <path d="M82.9 414.1L66.9 362Q94.4 360.4 121.9 342.4L132.8 401.9" stroke="#e2935c" stroke-width="2.94" />
  </g>
  <!-- Packets on the network -->
  <g class="packet" data-path="M171 410.6L175.2 453.3Q176.5 465.9 189 464.8A378 378 0 0 1 289 471.5Q301.3 474.2 304.2 462L314.1 420.2L321.2 422L317.1 437.7Q314.4 448.6 325.2 451.5A406 406 0 0 1 328.9 452.6Q339.6 455.9 343 445.2L348.1 429.8" data-trip="12" data-ahead="-0.01">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <g class="packet" data-path="M171 410.6L175.2 453.3Q176.5 465.9 189 464.8A378 378 0 0 1 289 471.5Q301.3 474.2 304.2 462L314.1 420.2L321.2 422L317.1 437.7Q314.4 448.6 325.2 451.5A406 406 0 0 1 328.9 452.6Q339.6 455.9 343 445.2L348.1 429.8" data-trip="12" data-ahead="2.99">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <g class="packet" data-path="M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350 350 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1L321.2 422L317.1 437.7Q314.4 448.6 325.2 451.5A406 406 0 0 1 328.9 452.6Q339.6 455.9 343 445.2L348.1 429.8" data-trip="12" data-ahead="-1.81">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <g class="packet" data-path="M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350 350 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1L321.2 422L317.1 437.7Q314.4 448.6 325.2 451.5A406 406 0 0 1 328.9 452.6Q339.6 455.9 343 445.2L348.1 429.8" data-trip="12" data-ahead="1.19">
    <rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1" fill="#e2935c" stroke="#26292b" stroke-width="1.1" />
  </g>
  <!-- The foot of the antenna -->
  <g transform="translate(347 433.1) rotate(7.21) scale(0.84)">
    <path d="M-13 9L-4 -36H4L13 9Z" fill="#26292b" />
  </g>
  <!-- A router that hides, and shows up under the pointer -->
  <g class="hidden-router" transform="translate(253.1 494.2) rotate(6.41) scale(0.59) translate(0 17)">
    <path d="M-11.5 5V-38H11.5V5Z" fill="#26292b" />
    <rect class="lamp" style="animation-delay: -4.1s" x="-7" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -5.33s" x="-1.5" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -4.51s" x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -5.74s" x="-1.5" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.97s" x="4" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.15s" x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -7.38s" x="4" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
  </g>
  <!-- 1973: an early computer -->
  <g transform="rotate(-5.61 172 414.1)">
    <g transform="translate(172 416.2) scale(0.79)">
      <path d="M-1.5 0V-46H1V0Z" fill="#d5d8d6" />
      <path d="M-18.5 0V-46H-1V0ZM0.5 0V-46H18.5V0Z" fill="#26292b" />
      <circle cx="-10" cy="-38" r="5" fill="#f7f7f5" />
      <circle cx="-10" cy="-38" r="1.6" fill="#26292b" />
      <circle cx="-10" cy="-25" r="5" fill="#f7f7f5" />
      <circle cx="-10" cy="-25" r="1.6" fill="#26292b" />
      <path d="M-15 -12H-5M3 -12H16M3 -8H16" stroke="#c3c9c6" stroke-width="1.5" />
      <rect class="lamp" style="animation-delay: -2.05s" x="2.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.28s" x="7.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.51s" x="12.6" y="-41" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.69s" x="7.6" y="-34.8" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.92s" x="12.6" y="-34.8" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -2.87s" x="2.6" y="-28.6" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -5.33s" x="12.6" y="-28.6" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -3.28s" x="2.6" y="-22.4" width="3" height="3" fill="#e2935c" />
      <rect class="lamp" style="animation-delay: -4.51s" x="7.6" y="-22.4" width="3" height="3" fill="#e2935c" />
    </g>
  </g>
  <!-- The burning router -->
  <g transform="translate(259 414.4) rotate(6.01) scale(0.73)">
    <g transform="rotate(9)">
      <g transform="translate(0 -27) scale(1.18)">
        <path class="fire" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#fff1dc" />
        <g transform="translate(1 4) scale(.46)">
          <path class="fire" style="animation-delay: -.8s" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#e2935c" />
        </g>
      </g>
      <path d="M-11.5 7V-24L-7.5 -26L-4 -24.5L1 -30L5 -28.5L11.5 -34V7Z" fill="#26292b" />
      <path d="M-7 -20h3.2v3.2h-3.2zM-1.5 -20h3.2v3.2h-3.2zM4 -20h3.2v3.2h-3.2zM-7 -14h3.2v3.2h-3.2zM-1.5 -14h3.2v3.2h-3.2zM4 -14h3.2v3.2h-3.2z" fill="#6b6462" />
      <path d="M-7 -5H7M-7 -1H7" stroke="#c3c9c6" stroke-width="1.5" />
    </g>
  </g>
  <!-- The last router -->
  <g transform="translate(314 423.8) rotate(13.45) scale(0.7)">
    <path d="M-11.5 5V-38H11.5V5Z" fill="#26292b" />
    <rect class="lamp" style="animation-delay: -6.15s" x="-7" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -8.61s" x="4" y="-32" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.56s" x="-7" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -7.79s" x="-1.5" y="-26" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -6.97s" x="-7" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -8.2s" x="-1.5" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <rect class="lamp" style="animation-delay: -9.43s" x="4" y="-20" width="3.2" height="3.2" fill="#e2935c" />
    <path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.5" />
  </g>
</svg>
`,be=t=>Object.fromEntries(Object.entries(t).map(([e,n])=>[e.replace(/^.*\//,"").replace(".svg",""),n.replace(/<!--.*?-->\s*/gs,"").replace(/^<svg xmlns="[^"]*" viewBox="[^"]*"/,"<g").replace(/<\/svg>\s*$/,"</g>")])),Me=be(Object.assign({"./objects/amplifier.svg":rr,"./objects/board.svg":sr,"./objects/campfire.svg":ar,"./objects/chappe-tower.svg":or,"./objects/fire.svg":ir,"./objects/flag.svg":lr,"./objects/guitarist.svg":cr,"./objects/repairing.svg":hr,"./objects/router-asleep.svg":dr,"./objects/router-on.svg":ur,"./objects/router-repaired.svg":fr,"./objects/router-watered.svg":gr,"./objects/street-lamp.svg":pr,"./objects/student-asleep.svg":mr,"./objects/student-hand-up.svg":wr,"./objects/student-laptop.svg":kr,"./objects/teacher.svg":yr,"./objects/telescope-stand.svg":vr,"./objects/telescope-tube.svg":xr,"./objects/wanderer.svg":br,"./objects/watering.svg":Mr})),Le=be(Object.assign({"./home/desk-back.svg":Lr,"./home/desk-front.svg":$r,"./home/phone-back.svg":_r,"./home/phone-front.svg":Hr}));var Ar=_("<button type=button class=year-note><!$><!/><span class=note>"),Pr=_("<button type=button class=spot><span class=note><!$><!/><!$><!/>"),jr=_("<b>");const Cr=[{year:"1794",text:"The first Chappe line links Paris and Lille. Its arms are read from afar, through a telescope."},{year:"1845",text:"The first electric line, Paris to Rouen. Its needles still imitate Chappe’s arms. Morse code came later."},{year:"1866",text:"Paris starts sending its post through pneumatic tubes, down in the sewers. It lasts until 1984."},{year:"1973",text:"Cyclades, by Louis Pouzin. Messages travel as datagrams, and each one finds its own way."}],Sr=[{title:"Balancing the load",text:"There is rarely only one good route. How do you share the traffic between several?"},{title:"Saving energy",text:"Networks are built for the busiest hour, but they stay fully on all night. They could adapt instead."},{title:"Rerouting fast",text:"When something breaks, packets need another way out at once, before the whole network has caught up."},{title:"Computing paths",text:"Which way should the data go? Everything I work on starts with that question, in one form or another."},{title:"",text:"I also studied how to reveal hidden parts of the Internet."}],tt=t=>`top: auto; bottom: calc(100% + ${t}px)`,Er={desk:{years:[[84,674,"left: 0"],[284,566,"left: 0"],[500,494,"left: 0"],[546,536,"left: 0"]],work:[[606,520,430,76,"left: 90px"],[762,370,84,82,`left: 0; ${tt(8)}`],[866,366,58,100,`left: 0; ${tt(8)}`],[680,396,40,62,`left: -60px; ${tt(32)}`],[876,546,42,50,"left: -60px"]]},phone:{years:[[16,494,"left: 0"],[70,466,"left: -30px"],[116,446,"left: -60px"],[150,498,"left: -100px"]],work:[[172,454,146,42,"left: -100px"],[184,366,50,50,`left: -120px; ${tt(8)}`],[248,362,34,60,`left: -140px; ${tt(8)}`],[154,376,36,46,`left: -100px; ${tt(18)}`],[243,477,28,32,"left: -140px"]]}};function Tr(t){const e=Er[t.variant];return[y(Z,{each:Cr,children:(n,r)=>{const[s,a,i]=e.years[r()];return(()=>{var o=L(Ar),c=o.firstChild,[l,h]=I(c.nextSibling),m=l.nextSibling;return`${s}px`!=null?o.style.setProperty("left",`${s}px`):o.style.removeProperty("left"),`${a}px`!=null?o.style.setProperty("top",`${a}px`):o.style.removeProperty("top"),A(o,()=>n.year,l,h),A(m,()=>n.text),P(g=>Qt(m,i,g)),o})()}}),y(Z,{each:Sr,children:(n,r)=>{const[s,a,i,o,c]=e.work[r()];return(()=>{var l=L(Pr),h=l.firstChild,m=h.firstChild,[g,w]=I(m.nextSibling),f=g.nextSibling,[d,u]=I(f.nextSibling);return`${s}px`!=null?l.style.setProperty("left",`${s}px`):l.style.removeProperty("left"),`${a}px`!=null?l.style.setProperty("top",`${a}px`):l.style.removeProperty("top"),`${i}px`!=null?l.style.setProperty("width",`${i}px`):l.style.removeProperty("width"),`${o}px`!=null?l.style.setProperty("height",`${o}px`):l.style.removeProperty("height"),A(h,(()=>{var p=Q(()=>!!n.title);return()=>p()&&(()=>{var k=L(jr);return A(k,()=>n.title),k})()})(),g,w),A(h,()=>n.text,d,u),P(p=>{var k=!n.title,C=n.title||"A hidden router",x=c;return k!==p.e&&l.classList.toggle("probe",p.e=k),C!==p.t&&b(l,"aria-label",p.t=C),p.a=Qt(h,x,p.a),p},{e:void 0,t:void 0,a:void 0}),l})()}})]}const $e=[{lasts:15,moves:15},{lasts:.5,moves:0},{lasts:5,moves:-5},{lasts:.5,moves:0},{lasts:14,moves:14}],Vr=$e.reduce((t,e)=>t+e.lasts,0),Rr=1.35,zr=t=>{let e=t%Vr,n=0;for(const{lasts:r,moves:s}of $e){if(e<=r)return n+s*e/r;e-=r,n+=s}return n},Qr=(t,e)=>(t%e+e)%e,Ir=t=>{const{path:e,trip:n,ahead:r,endSize:s="1"}=t.dataset,a=document.createElementNS("http://www.w3.org/2000/svg","path");a.setAttribute("d",e);const i=a.getTotalLength();return o=>{const c=Qr(Rr+Number(r)+o,Number(n))/Number(n),l=c*i,{x:h,y:m}=a.getPointAtLength(l),g=a.getPointAtLength(l-.1),w=a.getPointAtLength(l+.1),f=at(Math.atan2(w.y-g.y,w.x-g.x)),d=V(1,Number(s),c);t.setAttribute("transform",`translate(${h} ${m}) rotate(${f}) scale(${d})`)}},Nr=t=>{const e=Number(t.getAttribute("stroke-dashoffset")),s=t.getAttribute("stroke-dasharray").split(" ").map(Number).reduce((a,i)=>a+i,0)/Number(t.dataset.trip);return a=>t.setAttribute("stroke-dashoffset",String(e-s*a))},Or=t=>{const e=[...Array.from(t.querySelectorAll(".packet"),Ir),...Array.from(t.querySelectorAll(".morse"),Nr)],n=i=>e.forEach(o=>o(i));if(n(0),matchMedia("(prefers-reduced-motion: reduce)").matches)return()=>{};let r=0;const s=()=>{let i;const o=c=>{i??=c,n(zr((c-i)/1e3)),r=requestAnimationFrame(o)};r=requestAnimationFrame(o)},a=new IntersectionObserver(([i])=>{cancelAnimationFrame(r),i.isIntersecting&&s()});return a.observe(t),()=>{a.disconnect(),cancelAnimationFrame(r)}},mt={sky:"#d5d8d6",ground:"#f7f7f5"},Wt={sky:"#33383b",ground:"#1f2224"},N={desk:{...mt,width:1280,height:466,radius:2800,middle:830,top:322,sun:{x:842,y:620,r:142},moon:{x:862,y:620,r:172}},phone:{...mt,width:390,height:330,radius:900,middle:215,top:262,sun:{x:228,y:480,r:60},moon:{x:240,y:460,r:66}}},O={desk:{x:1150,y:138,size:1},phone:{x:338,y:92,size:.53}},ot={desk:{home:{...mt,width:1280,height:720,radius:1200,middle:760,top:445,angle:0,sun:{x:842,y:392,r:142},star:{x:1118,y:190,age:0,size:1},moon:{x:862,y:760,r:172}},research:{...N.desk,angle:48,star:{...O.desk,age:0}},publications:{...N.desk,angle:76,star:{...O.desk,age:1}},teaching:{...N.desk,angle:104,star:{...O.desk,age:2}},tools:{...N.desk,angle:132,star:{...O.desk,age:3,y:168},sky:"#dad5d0"},about:{...N.desk,angle:160,star:{...O.desk,age:4},sky:"#dfd8d0"},lost:{...N.desk,...Wt,angle:250,star:{...O.desk,age:0,size:0},moon:{x:862,y:262,r:172}}},phone:{home:{...mt,width:390,height:545,radius:430,middle:214,top:412,angle:0,sun:{x:228,y:378,r:60},star:{x:326,y:226,age:0,size:.53},moon:{x:240,y:560,r:66}},research:{...N.phone,angle:48,star:{...O.phone,age:0}},publications:{...N.phone,angle:76,star:{...O.phone,age:1}},teaching:{...N.phone,angle:104,star:{...O.phone,age:2}},tools:{...N.phone,angle:132,star:{...O.phone,age:3,x:354,y:100},sky:"#dad5d0"},about:{...N.phone,angle:160,star:{...O.phone,age:4},sky:"#dfd8d0"},lost:{...N.phone,...Wt,angle:250,star:{...O.phone,age:0,size:0},moon:{x:240,y:250,r:66}}}},Ut=Object.keys(ot.desk);var Zr=_('<nav aria-label="Publications by year">'),Br=_("<a class=block-year>"),Dr=_("<a><span class=box></span><span class=note><b></b><!$><!/>");const qt=Array.from(new Set(te.map(t=>t.year))).sort(),Fr={desk:{width:74,height:32,gap:3,first:492,last:1171,label:22,note:270},phone:{width:36,height:19,gap:2,first:33,last:357,label:17,note:230}};function Wr(t){const e=ot[t.variant].publications,n=Fr[t.variant],r=(n.last-n.first)/Math.max(1,qt.length-1),s=Math.min(n.width,r*.8);return(()=>{var a=L(Zr);return A(a,y(Z,{each:qt,children:(i,o)=>{const c=n.first+o()*r,{y:l,slope:h}=X(e,c),m=gt(h),g=d=>[c+Math.sin(m)*d,l-Math.cos(m)*d],[w,f]=g(-n.label);return[y(Z,{get each(){return te.filter(d=>d.year===i)},children:(d,u)=>{const[p,k]=g(n.height/2+1+u()*(n.height+n.gap)),C=Math.min(Math.max(p-n.note/2,10),e.width-n.note-10)-(p-s/2);return(()=>{var x=L(Dr),E=x.firstChild,S=E.nextSibling,B=S.firstChild,nt=B.nextSibling,[Y,rt]=I(nt.nextSibling);return A(B,()=>d.title),A(S,()=>d.venue,Y,rt),P(H=>{var $=`block type-${d.type.id}`,R=!Pe(d),v=`/publications#${d.id}`,M=`${d.title}, ${d.type.label.toLowerCase()}, ${i}`,j=`${(p-s/2).toFixed(1)}px`,T=`${(k-n.height/2).toFixed(1)}px`,D=`${s.toFixed(1)}px`,z=`${n.height}px`,F=`rotate(${h.toFixed(2)}deg)`,W=`${C.toFixed(0)}px`,U=`${n.note}px`;return $!==H.e&&ht(x,H.e=$),R!==H.t&&x.classList.toggle("dimmed",H.t=R),v!==H.a&&b(x,"href",H.a=v),M!==H.o&&b(x,"aria-label",H.o=M),j!==H.i&&((H.i=j)!=null?x.style.setProperty("left",j):x.style.removeProperty("left")),T!==H.n&&((H.n=T)!=null?x.style.setProperty("top",T):x.style.removeProperty("top")),D!==H.s&&((H.s=D)!=null?x.style.setProperty("width",D):x.style.removeProperty("width")),z!==H.h&&((H.h=z)!=null?x.style.setProperty("height",z):x.style.removeProperty("height")),F!==H.r&&((H.r=F)!=null?E.style.setProperty("transform",F):E.style.removeProperty("transform")),W!==H.d&&((H.d=W)!=null?S.style.setProperty("left",W):S.style.removeProperty("left")),U!==H.l&&((H.l=U)!=null?S.style.setProperty("width",U):S.style.removeProperty("width")),H},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),x})()}}),(()=>{var d=L(Br);return b(d,"href",`/publications#y${i}`),A(d,i),P(u=>{var p=`${w.toFixed(1)}px`,k=`${f.toFixed(1)}px`;return p!==u.e&&((u.e=p)!=null?d.style.setProperty("left",p):d.style.removeProperty("left")),k!==u.t&&((u.t=k)!=null?d.style.setProperty("top",k):d.style.removeProperty("top")),u},{e:void 0,t:void 0}),d})()]}})),a})()}const _t=(t,e,n,r)=>{const s=(e+n)/2,[a,i]=[X(t,e).y,X(t,n).y],o=X(t,s).y+r;return[`M${e} ${a}`,`C${e} ${a+r*1.25} ${e+r*.3} ${o} ${s} ${o}`,`S${n} ${i+r*1.25} ${n} ${i}`].join("")},Kt=(t,e,n,r,s,a)=>i=>{const o=n,c=X(i,r).y,l=r-25*s,h=r-15*s;return[_t(i,t+4*o,e-5*o,9*o),_t(i,e+5*o,l,8*o),`V${c-15*s}`,`Q${l} ${c-21*s} ${h} ${c-20*s}`,_t(i,e-4*o,a,17*o)].join("")},Ur={research:{desk:{hills:[{x:455,y:276,width:62},{x:985,y:268,width:70},{x:1150,y:236,width:96},{x:1262,y:262,width:84}],cables:{path:Kt(516,572,1.5,712,1.5,900),width:2},items:[{object:"router-asleep",x:516,scale:1.5},{object:"router-on",x:572,scale:1.5},{object:"student-laptop",x:712,scale:1.5},{object:"chappe-tower",x:900,scale:1.06},{object:"flag",x:1056,scale:1.1}],signposts:[{text:"Projects",href:"/research#projects",x:544},{text:"Supervised students",href:"/research#students",x:712},{text:"Presentations",href:"/research#presentations",x:900},{text:"Awards",href:"/research#awards",x:1075}]},phone:{hills:[{x:14,y:232,width:34},{x:290,y:226,width:30},{x:382,y:216,width:44}],cables:{path:Kt(44,76,.88,150,.9,244),width:1.2},items:[{object:"router-asleep",x:44,scale:.88},{object:"router-on",x:76,scale:.88},{object:"student-laptop",x:150,scale:.9},{object:"chappe-tower",x:244,scale:.58},{object:"flag",x:332,scale:.64}],signposts:[{text:"Projects",href:"/research#projects",x:60},{text:"Students",href:"/research#students",x:150},{text:"Presentations",href:"/research#presentations",x:244},{text:"Awards",href:"/research#awards",x:342}]}},teaching:{desk:{items:[{object:"board",x:556,scale:1.75},{object:"teacher",x:672,scale:1.75},{object:"student-hand-up",x:836,scale:1.75},{object:"student-asleep",x:1050,scale:1.75}],signposts:[{text:"Courses and materials",href:"/teaching#courses",x:612},{text:"TER subjects",href:"/teaching#ter",x:846},{text:"Past courses",href:"/teaching#past",x:1054}]},phone:{items:[{object:"board",x:52,scale:1},{object:"teacher",x:118,scale:1},{object:"student-hand-up",x:212,scale:1},{object:"student-asleep",x:310,scale:1}],signposts:[{text:"Courses",href:"/teaching#courses",x:80},{text:"TER subjects",href:"/teaching#ter",x:210},{text:"Past courses",href:"/teaching#past",x:318}]}},tools:{desk:{items:[{object:"router-repaired",x:656,scale:1.75},{object:"repairing",x:548,scale:1.75},{object:"router-watered",x:1009,scale:1.75},{object:"watering",x:900,scale:1.75}],signposts:[{text:"Some useful",href:"/tools#useful",x:604},{text:"Some less useful",href:"/tools#less-useful",x:962}]},phone:{items:[{object:"router-repaired",x:118,scale:1},{object:"repairing",x:56,scale:1},{object:"router-watered",x:294,scale:1},{object:"watering",x:232,scale:1}],signposts:[{text:"Some useful",href:"/tools#useful",x:86},{text:"Some less useful",href:"/tools#less-useful",x:270}]}},about:{desk:{items:[{object:"amplifier",x:576,scale:2.1},{object:"guitarist",x:656,scale:2.1},{object:"campfire",x:752,scale:2.1},{object:"telescope-stand",x:905,scale:2.1},{object:"telescope-tube",x:905,scale:2.1,aimedFrom:45}]},phone:{items:[{object:"amplifier",x:92,scale:1.2},{object:"guitarist",x:138,scale:1.2},{object:"campfire",x:194,scale:1.2},{object:"telescope-stand",x:284,scale:1.2},{object:"telescope-tube",x:284,scale:1.2,aimedFrom:45}]}},lost:{desk:{items:[{object:"wanderer",x:800,scale:2},{object:"street-lamp",x:905,scale:2}],signposts:[{text:"Back to the home page",href:"/",x:862}]},phone:{items:[{object:"wanderer",x:214,scale:.92},{object:"street-lamp",x:260,scale:.92}],signposts:[{text:"Back to the home page",href:"/",x:240}]}}};var _e=_("<svg><g></svg>",!1,!0,!1),qr=_("<svg><path fill=#c6cbc8></svg>",!1,!0,!1),Kr=_("<svg><g class=lit></svg>",!1,!0,!1),Gr=_('<svg role=img aria-label="A small planet at sunset, crossed by the history of networks. A Chappe tower signals with its arms. At the foot of the first telegraph pole, someone in a small station reads them through a telescope. The message then follows telegraph wires in Morse code, goes through a pneumatic tube into an early computer, and crosses a network of routers linked by buried cables to reach an antenna that points at a second, distant sun. One router is on fire and another is asleep, so the packets share the other routes. One more router is hidden deep underground. A small person sits on the sleeping one and toasts a marshmallow over the flames.">'),Jr=_("<svg aria-hidden=true><!$><!/><!$><!/>"),Xr=_('<nav aria-label="On this page">'),Yr=_("<svg><path fill=none stroke=#26292b></svg>",!1,!0,!1),ts=_("<a class=signpost>");const He=t=>t.page==="home"||t.page==="publications"?void 0:Ur[t.page][t.variant],es=t=>{const e=t.variant==="desk"?1:.62,n=He(t)?.hills??[],r=(s,a,i)=>`M${s-7.65*i} ${a+6.5*i}L${s-.75*i} ${a+.5*i}L${s} ${a}L${s+.55*i} ${a+.42*i}L${s+8.65*i} ${a+7.5*i}Z`;return y(q,{get when(){return t.page!=="home"},get fallback(){return(()=>{var s=L(_e);return P(()=>ft(s,"innerHTML",Le[`${t.variant}-back`])),s})()},get children(){return[y(Z,{each:n,children:s=>(()=>{var a=L(qr);return P(()=>b(a,"d",r(s.x,s.y,s.width))),a})()}),y(Z,{each:n,children:(s,a)=>(()=>{var i=L(Kr);return P(o=>{var c=`${.6+a()*.9}s`,l=`translate(${s.x} ${s.y+1}) scale(${e})`,h=Me.fire;return c!==o.e&&((o.e=c)!=null?i.style.setProperty("animation-delay",c):i.style.removeProperty("animation-delay")),l!==o.t&&b(i,"transform",o.t=l),h!==o.a&&ft(i,"innerHTML",o.a=h),o},{e:void 0,t:void 0,a:void 0}),i})()})]}})},ns=t=>{const e=ot[t.variant].home;let n;return Ct(()=>kt(Or(n))),[(()=>{var r=L(Gr),s=n;return typeof s=="function"?oe(s,r):n=r,P(a=>{var i=`0 0 ${e.width} ${e.height}`,o=Le[`${t.variant}-front`];return i!==a.e&&b(r,"viewBox",a.e=i),o!==a.t&&ft(r,"innerHTML",a.t=o),a},{e:void 0,t:void 0}),r})(),y(Tr,{get variant(){return t.variant}})]},rs=t=>{const e=ot[t.variant][t.page],n=He(t),r=(t.variant==="desk"?44:28)+(t.page==="lost"?14:0),s=({x:a,scale:i,aimedFrom:o})=>{const{y:c,slope:l}=X(e,a),h=`translate(${a} ${c}) rotate(${l}) scale(${i})`;if(!o)return h;const m={x:a+i*o*Math.sin(gt(l)),y:c-i*o*Math.cos(gt(l))},g=at(Math.atan2(e.star.y-m.y,e.star.x-m.x));return`${h} translate(0 ${-o}) rotate(${g-l})`};return[(()=>{var a=L(Jr),i=a.firstChild,[o,c]=I(i.nextSibling),l=o.nextSibling,[h,m]=I(l.nextSibling);return A(a,y(q,{get when(){return n.cables},children:g=>(()=>{var w=L(Yr);return P(f=>{var d=g().path(e),u=g().width;return d!==f.e&&b(w,"d",f.e=d),u!==f.t&&b(w,"stroke-width",f.t=u),f},{e:void 0,t:void 0}),w})()}),o,c),A(a,y(Z,{get each(){return n.items},children:g=>(()=>{var w=L(_e);return P(f=>{var d=s(g),u=Me[g.object];return d!==f.e&&b(w,"transform",f.e=d),u!==f.t&&ft(w,"innerHTML",f.t=u),f},{e:void 0,t:void 0}),w})()}),h,m),P(()=>b(a,"viewBox",`0 0 ${e.width} ${e.height}`)),a})(),(()=>{var a=L(Xr);return A(a,y(Z,{get each(){return n.signposts},children:i=>(()=>{var o=L(ts);return A(o,()=>i.text),P(c=>{var l=i.href,h=`${i.x}px`,m=`${Math.round(X(e,i.x).y+r)}px`;return l!==c.e&&b(o,"href",c.e=l),h!==c.t&&((c.t=h)!=null?o.style.setProperty("left",h):o.style.removeProperty("left")),m!==c.a&&((c.a=m)!=null?o.style.setProperty("top",m):o.style.removeProperty("top")),c},{e:void 0,t:void 0,a:void 0}),o})()})),a})()]},ss=t=>t.page==="home"?y(ns,{get variant(){return t.variant}}):t.page==="publications"?y(Wr,{get variant(){return t.variant}}):y(rs,t);var as=_("<div><svg class=stage aria-hidden=true><circle fill=#e2935c></circle><!$><!/><circle fill=#eecdb2></circle><!$><!/><!$><!/>"),os=_("<div><div class=stage>"),is=_("<svg><g></svg>",!1,!0,!1),ls=_("<div>"),cs=_("<svg><circle class=wave></svg>",!1,!0,!1),hs=_('<svg><circle class="wave late"></svg>',!1,!0,!1),ds=_("<svg><g><!$><!/><!$><!/></svg>",!1,!0,!1),Ae=_("<svg><circle></svg>",!1,!0,!1),us=_("<svg><rect height=20000></svg>",!1,!0,!1);const fs=()=>Number(getComputedStyle(document.documentElement).getPropertyValue("--scale"))||1,Gt=t=>{const e=ot[t.variant],n=f=>({camera:e[f],page:f,turning:!1,passing:1}),[r,s]=J(n(t.page)),a=()=>r().camera;let i,o=0,c=()=>{};const l=f=>{c();const d=i.clientWidth===0,u=matchMedia("(prefers-reduced-motion: reduce)").matches;if(d||u||t.hash)return s(n(f));const[p,k]=[a(),e[f]];o=i.clientWidth/2/fs(),ms(xe(p,k)),c=nr(p,k,(C,x)=>s({camera:C,page:f,turning:!0,passing:Math.min(1,(1-x)*5)}),()=>s(n(f)))};Ct(()=>Qe(wt(()=>t.page,l,{defer:!0}))),kt(()=>c());const h=f=>f===r().page||t.ready,m=f=>f===r().page||r().turning&&tr(e[f],a(),o),g=f=>r().turning?Yn(e[f],a()):void 0,w=f=>r().turning&&f!==r().page?r().passing:void 0;return[(()=>{var f=L(as),d=f.firstChild,u=d.firstChild,p=u.nextSibling,[k,C]=I(p.nextSibling),x=k.nextSibling,E=x.nextSibling,[S,B]=I(E.nextSibling),nt=S.nextSibling,[Y,rt]=I(nt.nextSibling),H=i;return typeof H=="function"?oe(H,f):i=f,A(d,y(gs,{get star(){return a().star},get waves(){return!r().turning},get width(){return a().width}}),k,C),A(d,y(Z,{get each(){return Ut.filter($=>$==="home"||$==="research")},children:$=>y(q,{get when(){return h($)},get children(){var R=L(is);return A(R,y(es,{page:$,get variant(){return t.variant}})),P(v=>{var M=m($)?void 0:"none",j=g($),T=w($);return M!==v.e&&b(R,"display",v.e=M),j!==v.t&&b(R,"transform",v.t=j),T!==v.a&&b(R,"opacity",v.a=T),v},{e:void 0,t:void 0,a:void 0}),R}})}),S,B),A(d,y(ps,{get view(){return a()}}),Y,rt),P($=>{var R=`planet ${t.variant}`,v=a().sky,M=a().sun.x,j=a().sun.y,T=a().sun.r,D=a().moon.x,z=a().moon.y,F=a().moon.r;return R!==$.e&&ht(f,$.e=R),v!==$.t&&(($.t=v)!=null?f.style.setProperty("background",v):f.style.removeProperty("background")),M!==$.a&&b(u,"cx",$.a=M),j!==$.o&&b(u,"cy",$.o=j),T!==$.i&&b(u,"r",$.i=T),D!==$.n&&b(x,"cx",$.n=D),z!==$.s&&b(x,"cy",$.s=z),F!==$.h&&b(x,"r",$.h=F),$},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),f})(),(()=>{var f=L(os),d=f.firstChild;return A(d,y(Z,{each:Ut,children:u=>y(q,{get when(){return h(u)},get children(){var p=L(ls);return ht(p,`scene scene-${u}`),A(p,y(ss,{page:u,get variant(){return t.variant}})),P(k=>{var C=m(u)?void 0:"none",x=`${e[u].width}px`,E=`${e[u].height}px`,S=g(u),B=w(u);return C!==k.e&&((k.e=C)!=null?p.style.setProperty("display",C):p.style.removeProperty("display")),x!==k.t&&((k.t=x)!=null?p.style.setProperty("width",x):p.style.removeProperty("width")),E!==k.a&&((k.a=E)!=null?p.style.setProperty("height",E):p.style.removeProperty("height")),S!==k.o&&((k.o=S)!=null?p.style.setProperty("transform",S):p.style.removeProperty("transform")),B!==k.i&&((k.i=B)!=null?p.style.setProperty("opacity",B):p.style.removeProperty("opacity")),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0}),p}})})),P(u=>{var p=`planet front ${t.variant}`,k=!!r().turning;return p!==u.e&&ht(f,u.e=p),k!==u.t&&f.classList.toggle("turning",u.t=k),u},{e:void 0,t:void 0}),f})()]},gs=t=>(()=>{var e=L(ds),n=e.firstChild,[r,s]=I(n.nextSibling),a=r.nextSibling,[i,o]=I(a.nextSibling);return A(e,y(Z,{get each(){return $t(t.star).map((c,l)=>l)},children:c=>(()=>{var l=L(Ae);return P(h=>{var m=$t(t.star)[c].r,g=$t(t.star)[c].color;return m!==h.e&&b(l,"r",h.e=m),g!==h.t&&b(l,"fill",h.t=g),h},{e:void 0,t:void 0}),l})()}),r,s),A(e,y(q,{get when(){return Q(()=>!!t.waves)()&&ye(t.star)>0},get children(){return[(()=>{var c=L(cs);return P(()=>b(c,"r",t.width*.2)),c})(),(()=>{var c=L(hs);return P(()=>b(c,"r",t.width*.2)),c})()]}}),i,o),P(()=>b(e,"transform",`translate(${t.star.x} ${t.star.y})`)),e})(),ps=t=>{const e=()=>t.view.top+t.view.radius;return[(()=>{var n=L(Ae);return P(r=>{var s=t.view.middle,a=e(),i=t.view.radius,o=t.view.ground;return s!==r.e&&b(n,"cx",r.e=s),a!==r.t&&b(n,"cy",r.t=a),i!==r.a&&b(n,"r",r.a=i),o!==r.o&&b(n,"fill",r.o=o),r},{e:void 0,t:void 0,a:void 0,o:void 0}),n})(),(()=>{var n=L(us);return P(r=>{var s=t.view.middle-t.view.radius,a=e(),i=t.view.radius*2,o=t.view.ground;return s!==r.e&&b(n,"x",r.e=s),a!==r.t&&b(n,"y",r.t=a),i!==r.a&&b(n,"width",r.a=i),o!==r.o&&b(n,"fill",r.o=o),r},{e:void 0,t:void 0,a:void 0,o:void 0}),n})()]};let Jt;const ms=t=>{const e=document.documentElement;e.style.setProperty("--turn-time",`${t}ms`),e.classList.add("turning"),clearTimeout(Jt),Jt=window.setTimeout(()=>e.classList.remove("turning"),t+400)};function ws(t){const[e,n]=J(!1);return Ct(()=>n(!0)),[y(Gt,{get page(){return t.page},get hash(){return t.hash},variant:"desk",get ready(){return e()}}),y(Gt,{get page(){return t.page},get hash(){return t.hash},variant:"phone",get ready(){return e()}})]}var ks=_('<a class=menu-home href=/><span>Jean-Romain Luttringer</span><svg viewBox="0 0 24 24"aria-hidden=true><path d="M3 12 12 4l9 8M5.5 10v10.5h13V10"fill=none stroke=currentColor stroke-width=2.2 stroke-linecap=round stroke-linejoin=round></path><path d="M10 14.5h4v6h-4z"fill=var(--color-sun)>'),ys=_("<div class=site><header class=menu><!$><!/><nav class=menu-links aria-label=Pages></nav></header><!$><!/><main>"),vs=_("<a>");const Xt=[{href:"/research",text:"Research",page:"research"},{href:"/publications",text:"Publications",page:"publications"},{href:"/teaching",text:"Teaching",page:"teaching"},{href:"/tools",text:"Tools",page:"tools"},{href:"/about",text:"About",page:"about"}];function xs(t){const e=un(),n=()=>{const r=e.pathname.replace(/\/+$/,"")||"/";return r==="/"?"home":Xt.find(s=>s.href===r)?.page??"lost"};return(()=>{var r=L(ys),s=r.firstChild,a=s.firstChild,[i,o]=I(a.nextSibling),c=i.nextSibling,l=s.nextSibling,[h,m]=I(l.nextSibling),g=h.nextSibling;return A(s,y(q,{get when(){return n()!=="home"},get children(){return L(ks)}}),i,o),A(c,y(Z,{each:Xt,children:w=>(()=>{var f=L(vs);return A(f,()=>w.text),P(d=>{var u=w.href,p=n()===w.page?"page":void 0;return u!==d.e&&b(f,"href",d.e=u),p!==d.t&&b(f,"aria-current",d.t=p),d},{e:void 0,t:void 0}),f})()})),A(r,y(ws,{get page(){return n()},get hash(){return e.hash}}),h,m),A(g,y(Ie,{get children(){return t.children}})),P(w=>{var f=n()==="lost",d=n()==="about";return f!==w.e&&r.classList.toggle("night",w.e=f),d!==w.t&&r.classList.toggle("supernova",w.t=d),w},{e:void 0,t:void 0}),r})()}function bs(){return y(Ne,{get children(){return[y(Oe,{children:"Jean-Romain Luttringer"}),y(An,{root:xs,get children(){return y(Un,{})}})]}})}const Ms=t=>null;var Ls=_("<span style=font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;>");const $s=t=>{const e="Error | Uncaught Client Exception";return y(Ze,{fallback:n=>(console.error(n),[(()=>{var r=L(Ls);return A(r,e),r})(),y(Ms,{code:500})]),get children(){return t.children}})};function _s(t,e){return Be(t,e)}function Yt(t){return t.children}function Hs(){return y(Yt,{get children(){return y(Yt,{get children(){return y($s,{get children(){return y(bs,{})}})}})}})}const{pathname:Ht,search:As,hash:Ps}=window.location;Ht!=="/"&&Ht.endsWith("/")?window.location.replace(Ht.replace(/\/+$/,"")+As+Ps):_s(()=>y(Hs,{}),document.getElementById("app"));const Qs=void 0;export{Qs as default};
