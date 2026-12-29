const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/_...404_-yWFr5q-7.js","assets/Page-DU7HXtg_.js","assets/index-DRMdPEcN.js","assets/about-DT506gbO.js","assets/Contact-Bciw1Xf-.js","assets/about-BwH5BNs5.js","assets/js-yaml-mbYHt68G.js","assets/about-DdHG_n_B.css","assets/index-Bzh-g0Fe.js","assets/index-Cw8SXbop.css","assets/publications-bRW8C4Gw.js","assets/publication-filter-DDJdcpIu.js","assets/text-C-Nnzz2S.js","assets/publication-filter-dXUgEQTM.css","assets/research-B7T8EYgk.js","assets/research-D7YPcEaf.css","assets/teaching-vHXRYzNP.js","assets/tools-UoO1_TuN.js","assets/tools-CjenWMTn.css"])))=>i.map(i=>d[i]);
/* empty css              *//* empty css              */import{a as ke,i as Ie}from"./publication-filter-DDJdcpIu.js";/* empty css                 *//* empty css              */import{r as ye,c as U,g as me,u as we,a as Me,b as ot,d as F,o as mt,e as xe,i as ze,s as Ne,f as Oe,h as Fe,j as L,k as De,S as ut,l as We,m as Qt,n as Lt,p as Ue,q as R,t as E,w as it,x as ct,y as ht,z as S,A as Be,F as X,B as Y,C as ee,D as V,E as gt,G as be,H as q,I as qe,J as Ke,K as Ge,M as Je,T as Xe,L as Ye,N as tn}from"./index-DRMdPEcN.js";import"./js-yaml-mbYHt68G.js";import"./text-C-Nnzz2S.js";const vt="Invariant Violation",{setPrototypeOf:en=function(t,e){return t.__proto__=e,t}}=Object;class It extends Error{framesToPop=1;name=vt;constructor(e=vt){super(typeof e=="number"?`${vt}: ${e} (see https://github.com/apollographql/invariant-packages)`:e),en(this,It.prototype)}}function Ht(t,e){if(!t)throw new It(e)}const nn=/^[A-Za-z]:\//;function rn(t=""){return t&&t.replace(/\\/g,"/").replace(nn,e=>e.toUpperCase())}const an=/^[/\\]{2}/,sn=/^[/\\](?![/\\])|^[/\\]{2}(?!\.)|^[A-Za-z]:[/\\]/,on=/^[A-Za-z]:$/,ln=function(t){if(t.length===0)return".";t=rn(t);const e=t.match(an),n=St(t),r=t[t.length-1]==="/";return t=cn(t,!n),t.length===0?n?"/":r?"./":".":(r&&(t+="/"),on.test(t)&&(t+="/"),e?n?`//${t}`:`//./${t}`:n&&!St(t)?`/${t}`:t)},Le=function(...t){if(t.length===0)return".";let e;for(const n of t)n&&n.length>0&&(e===void 0?e=n:e+=`/${n}`);return e===void 0?".":ln(e.replace(/\/\/+/g,"/"))};function cn(t,e){let n="",r=0,a=-1,s=0,o=null;for(let l=0;l<=t.length;++l){if(l<t.length)o=t[l];else{if(o==="/")break;o="/"}if(o==="/"){if(!(a===l-1||s===1))if(s===2){if(n.length<2||r!==2||n[n.length-1]!=="."||n[n.length-2]!=="."){if(n.length>2){const p=n.lastIndexOf("/");p===-1?(n="",r=0):(n=n.slice(0,p),r=n.length-1-n.lastIndexOf("/")),a=l,s=0;continue}else if(n.length>0){n="",r=0,a=l,s=0;continue}}e&&(n+=n.length>0?"/..":"..",r=2)}else n.length>0?n+=`/${t.slice(a+1,l)}`:n=t.slice(a+1,l),r=l-a-1;a=l,s=0}else o==="."&&s!==-1?++s:s=-1}return n}const St=function(t){return sn.test(t)};function hn(t){return`virtual:${t}`}function dn(t){return t.handler?.endsWith(".html")?St(t.handler)?t.handler:Le(t.root,t.handler):`$vinxi/handler/${t.name}`}const pn=new Proxy({},{get(t,e){return Ht(typeof e=="string","Bundler name should be a string"),{name:e,type:"client",handler:hn(dn({name:e})),baseURL:"/_build",chunks:new Proxy({},{get(n,r){Ht(typeof r=="string","Chunk expected");let a=Le("/_build",r+".mjs");return{import(){return import(a)},output:{path:a}}}}),inputs:new Proxy({},{get(n,r){Ht(typeof r=="string","Input must be string");let a=window.manifest[r].output;return{async import(){return import(a)},async assets(){return window.manifest[r].assets},output:{path:a}}}})}}});globalThis.MANIFEST=pn;function ve(){let t=new Set;function e(a){return t.add(a),()=>t.delete(a)}let n=!1;function r(a,s){if(n)return!(n=!1);const o={to:a,options:s,defaultPrevented:!1,preventDefault:()=>o.defaultPrevented=!0};for(const l of t)l.listener({...o,from:l.location,retry:p=>{p&&(n=!0),l.navigate(a,{...s,resolve:!1})}});return!o.defaultPrevented}return{subscribe:e,confirm:r}}let Rt;function zt(){(!window.history.state||window.history.state._depth==null)&&window.history.replaceState({...window.history.state,_depth:window.history.length-1},""),Rt=window.history.state._depth}zt();function fn(t){return{...t,_depth:window.history.state&&window.history.state._depth}}function un(t,e){let n=!1;return()=>{const r=Rt;zt();const a=r==null?null:Rt-r;if(n){n=!1;return}a&&e(a)?(n=!0,window.history.go(-a)):t()}}const gn=/^(?:[a-z0-9]+:)?\/\//i,kn=/^\/+|(\/)\/+$/g,He="http://sr";function ft(t,e=!1){const n=t.replace(kn,"$1");return n?e||/^[?#]/.test(n)?n:"/"+n:""}function kt(t,e,n){if(gn.test(e))return;const r=ft(t),a=n&&ft(n);let s="";return!a||e.startsWith("/")?s=r:a.toLowerCase().indexOf(r.toLowerCase())!==0?s=r+a:s=a,(s||"/")+ft(e,!s)}function yn(t,e){if(t==null)throw new Error(e);return t}function mn(t,e){return ft(t).replace(/\/*(\*.*)?$/g,"")+ft(e)}function _e(t){const e={};return t.searchParams.forEach((n,r)=>{r in e?Array.isArray(e[r])?e[r].push(n):e[r]=[e[r],n]:e[r]=n}),e}function wn(t,e,n){const[r,a]=t.split("/*",2),s=r.split("/").filter(Boolean),o=s.length;return l=>{const p=l.split("/").filter(Boolean),i=p.length-o;if(i<0||i>0&&a===void 0&&!e)return null;const f={path:o?"":"/",params:{}},w=h=>n===void 0?void 0:n[h];for(let h=0;h<o;h++){const m=s[h],H=m[0]===":",d=H?p[h]:p[h].toLowerCase(),c=H?m.slice(1):m.toLowerCase();if(H&&_t(d,w(c)))f.params[c]=d;else if(H||!_t(d,c))return null;f.path+=`/${d}`}if(a){const h=i?p.slice(-i).join("/"):"";if(_t(h,w(a)))f.params[a]=h;else return null}return f}}function _t(t,e){const n=r=>r===t;return e===void 0?!0:typeof e=="string"?n(e):typeof e=="function"?e(t):Array.isArray(e)?e.some(n):e instanceof RegExp?e.test(t):!1}function Mn(t){const[e,n]=t.pattern.split("/*",2),r=e.split("/").filter(Boolean);return r.reduce((a,s)=>a+(s.startsWith(":")?2:3),r.length-(n===void 0?0:1))}function $e(t){const e=new Map,n=me();return new Proxy({},{get(r,a){return e.has(a)||ye(n,()=>e.set(a,U(()=>t()[a]))),e.get(a)()},getOwnPropertyDescriptor(){return{enumerable:!0,configurable:!0}},ownKeys(){return Reflect.ownKeys(t())}})}function Ce(t){let e=/(\/?\:[^\/]+)\?/.exec(t);if(!e)return[t];let n=t.slice(0,e.index),r=t.slice(e.index+e[0].length);const a=[n,n+=e[1]];for(;e=/^(\/\:[^\/]+)\?/.exec(r);)a.push(n+=e[1]),r=r.slice(e[0].length);return Ce(r).reduce((s,o)=>[...s,...a.map(l=>l+o)],[])}const xn=100,Pe=Me(),Ae=Me(),bn=()=>yn(we(Pe),"<A> and 'use' router primitives can be only used inside a Route."),Ln=()=>bn().location;function vn(t,e=""){const{component:n,preload:r,load:a,children:s,info:o}=t,l=!s||Array.isArray(s)&&!s.length,p={key:t,component:n,preload:r||a,info:o};return Ve(t.path).reduce((i,f)=>{for(const w of Ce(f)){const h=mn(e,w);let m=l?h:h.split("/*",1)[0];m=m.split("/").map(H=>H.startsWith(":")||H.startsWith("*")?H:encodeURIComponent(H)).join("/"),i.push({...p,originalPath:f,pattern:m,matcher:wn(m,!l,t.matchFilters)})}return i},[])}function Hn(t,e=0){return{routes:t,score:Mn(t[t.length-1])*1e4-e,matcher(n){const r=[];for(let a=t.length-1;a>=0;a--){const s=t[a],o=s.matcher(n);if(!o)return null;r.unshift({...o,route:s})}return r}}}function Ve(t){return Array.isArray(t)?t:[t]}function Se(t,e="",n=[],r=[]){const a=Ve(t);for(let s=0,o=a.length;s<o;s++){const l=a[s];if(l&&typeof l=="object"){l.hasOwnProperty("path")||(l.path="");const p=vn(l,e);for(const i of p){n.push(i);const f=Array.isArray(l.children)&&l.children.length===0;if(l.children&&!f)Se(l.children,i.pattern,n,r);else{const w=Hn([...n],r.length);r.push(w)}n.pop()}}}return n.length?r:r.sort((s,o)=>o.score-s.score)}function $t(t,e){for(let n=0,r=t.length;n<r;n++){const a=t[n].matcher(e);if(a)return a}return[]}function _n(t,e,n){const r=new URL(He),a=U(f=>{const w=t();try{return new URL(w,r)}catch{return console.error(`Invalid path ${w}`),f}},r,{equals:(f,w)=>f.href===w.href}),s=U(()=>a().pathname),o=U(()=>a().search,!0),l=U(()=>a().hash),p=()=>"",i=mt(o,()=>_e(a()));return{get pathname(){return s()},get search(){return o()},get hash(){return l()},get state(){return e()},get key(){return p()},query:n?n(i):$e(i)}}let nt;function $n(){return nt}function Cn(t,e,n,r={}){const{signal:[a,s],utils:o={}}=t,l=o.parsePath||(x=>x),p=o.renderPath||(x=>x),i=o.beforeLeave||ve(),f=kt("",r.base||"");if(f===void 0)throw new Error(`${f} is not a valid base path`);f&&!a().value&&s({value:f,replace:!0,scroll:!1});const[w,h]=ot(!1);let m;const H=(x,b)=>{b.value===d()&&b.state===u()||(m===void 0&&h(!0),nt=x,m=b,Ne(()=>{m===b&&(c(m.value),y(m.state),Fe(),v[1](C=>C.filter(T=>T.pending)))}).finally(()=>{m===b&&Oe(()=>{nt=void 0,x==="navigate"&&N(m),h(!1),m=void 0})}))},[d,c]=ot(a().value),[u,y]=ot(a().state),M=_n(d,u,o.queryWrapper),g=[],v=ot([]),_=U(()=>typeof r.transformUrl=="function"?$t(e(),r.transformUrl(M.pathname)):$t(e(),M.pathname)),A=()=>{const x=_(),b={};for(let C=0;C<x.length;C++)Object.assign(b,x[C].params);return b},Q=o.paramsWrapper?o.paramsWrapper(A,e):$e(A),P={pattern:f,path:()=>f,outlet:()=>null,resolvePath(x){return kt(f,x)}};return F(mt(a,x=>H("native",x),{defer:!0})),{base:P,location:M,params:Q,isRouting:w,renderPath:p,parsePath:l,navigatorFactory:$,matches:_,beforeLeave:i,preloadRoute:J,singleFlight:r.singleFlight===void 0?!0:r.singleFlight,submissions:v};function j(x,b,C){xe(()=>{if(typeof b=="number"){b&&(o.go?o.go(b):console.warn("Router integration does not support relative routing"));return}const T=!b||b[0]==="?",{replace:D,resolve:O,scroll:K,state:W}={replace:!1,resolve:!T,scroll:!0,...C},B=O?x.resolvePath(b):kt(T&&M.pathname||"",b);if(B===void 0)throw new Error(`Path '${b}' is not a routable path`);if(g.length>=xn)throw new Error("Too many redirects");const k=d();(B!==k||W!==u())&&(ze||i.confirm(B,C)&&(g.push({value:k,replace:D,scroll:K,state:u()}),H("navigate",{value:B,state:W})))})}function $(x){return x=x||we(Ae)||P,(b,C)=>j(x,b,C)}function N(x){const b=g[0];b&&(s({...x,replace:b.replace,scroll:b.scroll}),g.length=0)}function J(x,b){const C=$t(e(),x.pathname),T=nt;nt="preload";for(let D in C){const{route:O,params:K}=C[D];O.component&&O.component.preload&&O.component.preload();const{preload:W}=O;b&&W&&ye(n(),()=>W({params:K,location:{pathname:x.pathname,search:x.search,hash:x.hash,query:_e(x),state:null,key:""},intent:"preload"}))}nt=T}}function Pn(t,e,n,r){const{base:a,location:s,params:o}=t,{pattern:l,component:p,preload:i}=r().route,f=U(()=>r().path);p&&p.preload&&p.preload();const w=i?i({params:o,location:s,intent:nt||"initial"}):void 0;return{parent:e,pattern:l,path:f,outlet:()=>p?L(p,{params:o,location:s,data:w,get children(){return n()}}):n(),resolvePath(m){return kt(a.path(),m,f())}}}const An=t=>e=>{const{base:n}=e,r=De(()=>e.children),a=U(()=>Se(r(),e.base||""));let s;const o=Cn(t,a,()=>s,{base:n,singleFlight:e.singleFlight,transformUrl:e.transformUrl});return t.create&&t.create(o),L(Pe.Provider,{value:o,get children(){return L(Vn,{routerState:o,get root(){return e.root},get preload(){return e.rootPreload||e.rootLoad},get children(){return[U(()=>(s=me())&&null),L(Sn,{routerState:o,get branches(){return a()}})]}})}})};function Vn(t){const e=t.routerState.location,n=t.routerState.params,r=U(()=>t.preload&&xe(()=>{t.preload({params:n,location:e,intent:$n()||"initial"})}));return L(ut,{get when(){return t.root},keyed:!0,get fallback(){return t.children},children:a=>L(a,{params:n,location:e,get data(){return r()},get children(){return t.children}})})}function Sn(t){const e=[];let n;const r=U(mt(t.routerState.matches,(a,s,o)=>{let l=s&&a.length===s.length;const p=[];for(let i=0,f=a.length;i<f;i++){const w=s&&s[i],h=a[i];o&&w&&h.route.key===w.route.key?p[i]=o[i]:(l=!1,e[i]&&e[i](),We(m=>{e[i]=m,p[i]=Pn(t.routerState,p[i-1]||t.routerState.base,ne(()=>r()[i+1]),()=>t.routerState.matches()[i])}))}return e.splice(a.length).forEach(i=>i()),o&&l?o:(n=p[0],p)}));return ne(()=>r()&&n)()}const ne=t=>()=>L(ut,{get when(){return t()},keyed:!0,children:e=>L(Ae.Provider,{value:e,get children(){return e.outlet()}})});function Rn([t,e],n,r){return[t,r?a=>e(r(a)):e]}function En(t){let e=!1;const n=a=>typeof a=="string"?{value:a}:a,r=Rn(ot(n(t.get()),{equals:(a,s)=>a.value===s.value&&a.state===s.state}),void 0,a=>(!e&&t.set(a),Lt.registry&&!Lt.done&&(Lt.done=!0),a));return t.init&&Qt(t.init((a=t.get())=>{e=!0,r[1](n(a)),e=!1})),An({signal:r,create:t.create,utils:t.utils})}function jn(t,e,n){return t.addEventListener(e,n),()=>t.removeEventListener(e,n)}function Zn(t,e){const n=t&&document.getElementById(t);n?n.scrollIntoView():e&&window.scrollTo(0,0)}const Tn=new Map;function Qn(t=!0,e=!1,n="/_server",r){return a=>{const s=a.base.path(),o=a.navigatorFactory(a.base);let l,p;function i(d){return d.namespaceURI==="http://www.w3.org/2000/svg"}function f(d){if(d.defaultPrevented||d.button!==0||d.metaKey||d.altKey||d.ctrlKey||d.shiftKey)return;const c=d.composedPath().find(_=>_ instanceof Node&&_.nodeName.toUpperCase()==="A");if(!c||e&&!c.hasAttribute("link"))return;const u=i(c),y=u?c.href.baseVal:c.href;if((u?c.target.baseVal:c.target)||!y&&!c.hasAttribute("state"))return;const g=(c.getAttribute("rel")||"").split(/\s+/);if(c.hasAttribute("download")||g&&g.includes("external"))return;const v=u?new URL(y,document.baseURI):new URL(y);if(!(v.origin!==window.location.origin||s&&v.pathname&&!v.pathname.toLowerCase().startsWith(s.toLowerCase())))return[c,v]}function w(d){const c=f(d);if(!c)return;const[u,y]=c,M=a.parsePath(y.pathname+y.search+y.hash),g=u.getAttribute("state");d.preventDefault(),o(M,{resolve:!1,replace:u.hasAttribute("replace"),scroll:!u.hasAttribute("noscroll"),state:g?JSON.parse(g):void 0})}function h(d){const c=f(d);if(!c)return;const[u,y]=c;r&&(y.pathname=r(y.pathname)),a.preloadRoute(y,u.getAttribute("preload")!=="false")}function m(d){clearTimeout(l);const c=f(d);if(!c)return p=null;const[u,y]=c;p!==u&&(r&&(y.pathname=r(y.pathname)),l=setTimeout(()=>{a.preloadRoute(y,u.getAttribute("preload")!=="false"),p=u},20))}function H(d){if(d.defaultPrevented)return;let c=d.submitter&&d.submitter.hasAttribute("formaction")?d.submitter.getAttribute("formaction"):d.target.getAttribute("action");if(!c)return;if(!c.startsWith("https://action/")){const y=new URL(c,He);if(c=a.parsePath(y.pathname+y.search),!c.startsWith(n))return}if(d.target.method.toUpperCase()!=="POST")throw new Error("Only POST forms are supported for Actions");const u=Tn.get(c);if(u){d.preventDefault();const y=new FormData(d.target,d.submitter);u.call({r:a,f:d.target},d.target.enctype==="multipart/form-data"?y:new URLSearchParams(y))}}Ue(["click","submit"]),document.addEventListener("click",w),t&&(document.addEventListener("mousemove",m,{passive:!0}),document.addEventListener("focusin",h,{passive:!0}),document.addEventListener("touchstart",h,{passive:!0})),document.addEventListener("submit",H),Qt(()=>{document.removeEventListener("click",w),t&&(document.removeEventListener("mousemove",m),document.removeEventListener("focusin",h),document.removeEventListener("touchstart",h)),document.removeEventListener("submit",H)})}}function In(t){const e=()=>{const r=window.location.pathname.replace(/^\/+/,"/")+window.location.search,a=window.history.state&&window.history.state._depth&&Object.keys(window.history.state).length===1?void 0:window.history.state;return{value:r+window.location.hash,state:a}},n=ve();return En({get:e,set({value:r,replace:a,scroll:s,state:o}){a?window.history.replaceState(fn(o),"",r):window.history.pushState(o,"",r),Zn(decodeURIComponent(window.location.hash.slice(1)),s),zt()},init:r=>jn(window,"popstate",un(r,a=>{if(a&&a<0)return!n.confirm(a);{const s=e();return!n.confirm(s.value,{state:s.state})}})),create:Qn(t.preload,t.explicitLinks,t.actionBase,t.transformUrl),utils:{go:r=>window.history.go(r),beforeLeave:n}})(t)}function zn(t){t.forEach(e=>{if(!e.attrs.href)return;let n=document.head.querySelector(`link[href="${e.attrs.href}"]`);n||(n=document.createElement("link"),n.setAttribute("rel","preload"),n.setAttribute("as","style"),n.setAttribute("href",e.attrs.href),document.head.appendChild(n))})}var Nn=E("<style>"),On=E("<link>"),Fn=E("<script> "),Dn=E("<noscript>");const Wn={style:t=>(()=>{var e=R(Nn);return it(e,ct(()=>t.attrs),!1,!0),S(e,()=>t.children),ht(),e})(),link:t=>(()=>{var e=R(On);return it(e,ct(()=>t.attrs),!1,!1),ht(),e})(),script:t=>t.attrs.src?(()=>{var e=R(Fn);return it(e,ct(()=>t.attrs,{get id(){return t.key}}),!1,!0),ht(),e})():null,noscript:t=>(()=>{var e=R(Dn);return it(e,ct(()=>t.attrs),!1,!0),ht(),e})()};function Un(t,e){let{tag:n,attrs:{key:r,...a}={key:void 0},children:s}=t;return Wn[n]({attrs:{...a,nonce:e},key:r,children:s})}function Bn(t,e,n,r="default"){return Be(async()=>{{const s=(await t.import())[r],l=(await e.inputs?.[t.src].assets()).filter(i=>i.tag==="style"||i.attrs.rel==="stylesheet");return typeof window<"u"&&zn(l),{default:i=>[...l.map(f=>Un(f)),L(s,i)]}}})}const lt={NORMAL:0,WILDCARD:1,PLACEHOLDER:2};function qn(t={}){const e={options:t,rootNode:Re(),staticRoutesMap:{}},n=r=>t.strictTrailingSlash?r:r.replace(/\/$/,"")||"/";if(t.routes)for(const r in t.routes)re(e,n(r),t.routes[r]);return{ctx:e,lookup:r=>Kn(e,n(r)),insert:(r,a)=>re(e,n(r),a),remove:r=>Gn(e,n(r))}}function Kn(t,e){const n=t.staticRoutesMap[e];if(n)return n.data;const r=e.split("/"),a={};let s=!1,o=null,l=t.rootNode,p=null;for(let i=0;i<r.length;i++){const f=r[i];l.wildcardChildNode!==null&&(o=l.wildcardChildNode,p=r.slice(i).join("/"));const w=l.children.get(f);if(w===void 0){if(l&&l.placeholderChildren.length>1){const h=r.length-i;l=l.placeholderChildren.find(m=>m.maxDepth===h)||null}else l=l.placeholderChildren[0]||null;if(!l)break;l.paramName&&(a[l.paramName]=f),s=!0}else l=w}return(l===null||l.data===null)&&o!==null&&(l=o,a[l.paramName||"_"]=p,s=!0),l?s?{...l.data,params:s?a:void 0}:l.data:null}function re(t,e,n){let r=!0;const a=e.split("/");let s=t.rootNode,o=0;const l=[s];for(const p of a){let i;if(i=s.children.get(p))s=i;else{const f=Jn(p);i=Re({type:f,parent:s}),s.children.set(p,i),f===lt.PLACEHOLDER?(i.paramName=p==="*"?`_${o++}`:p.slice(1),s.placeholderChildren.push(i),r=!1):f===lt.WILDCARD&&(s.wildcardChildNode=i,i.paramName=p.slice(3)||"_",r=!1),l.push(i),s=i}}for(const[p,i]of l.entries())i.maxDepth=Math.max(l.length-p,i.maxDepth||0);return s.data=n,r===!0&&(t.staticRoutesMap[e]=s),s}function Gn(t,e){let n=!1;const r=e.split("/");let a=t.rootNode;for(const s of r)if(a=a.children.get(s),!a)return n;if(a.data){const s=r.at(-1)||"";a.data=null,Object.keys(a.children).length===0&&a.parent&&(a.parent.children.delete(s),a.parent.wildcardChildNode=null,a.parent.placeholderChildren=[]),n=!0}return n}function Re(t={}){return{type:t.type||lt.NORMAL,maxDepth:0,parent:t.parent||null,children:new Map,data:t.data||null,paramName:t.paramName||null,wildcardChildNode:null,placeholderChildren:[]}}function Jn(t){return t.startsWith("**")?lt.WILDCARD:t[0]===":"||t==="*"?lt.PLACEHOLDER:lt.NORMAL}const Xn="modulepreload",Yn=function(t){return"/_build/"+t},ae={},et=function(e,n,r){let a=Promise.resolve();if(n&&n.length>0){let o=function(i){return Promise.all(i.map(f=>Promise.resolve(f).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),p=l?.nonce||l?.getAttribute("nonce");a=o(n.map(i=>{if(i=Yn(i),i in ae)return;ae[i]=!0;const f=i.endsWith(".css"),w=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${i}"]${w}`))return;const h=document.createElement("link");if(h.rel=f?"stylesheet":Xn,f||(h.as="script"),h.crossOrigin="",h.href=i,p&&h.setAttribute("nonce",p),document.head.appendChild(h),f)return new Promise((m,H)=>{h.addEventListener("load",m),h.addEventListener("error",()=>H(new Error(`Unable to preload CSS for ${i}`)))})}))}function s(o){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=o,window.dispatchEvent(l),!l.defaultPrevented)throw o}return a.then(o=>{for(const l of o||[])l.status==="rejected"&&s(l.reason);return e().catch(s)})},Ee=[{page:!0,$component:{src:"src/routes/[...404].tsx?pick=default&pick=$css",build:()=>et(()=>import("./_...404_-yWFr5q-7.js"),__vite__mapDeps([0,1,2])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/[...404].tsx?pick=default&pick=$css"].output.path)},path:"/*404",filePath:"/home/claude/site/src/routes/[...404].tsx"},{page:!0,$component:{src:"src/routes/about.tsx?pick=default&pick=$css",build:()=>et(()=>import("./about-DT506gbO.js"),__vite__mapDeps([3,2,4,1,5,6,7])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/about.tsx?pick=default&pick=$css"].output.path)},path:"/about",filePath:"/home/claude/site/src/routes/about.tsx"},{page:!0,$component:{src:"src/routes/index.tsx?pick=default&pick=$css",build:()=>et(()=>import("./index-Bzh-g0Fe.js"),__vite__mapDeps([8,2,4,1,9])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/index.tsx?pick=default&pick=$css"].output.path)},path:"/",filePath:"/home/claude/site/src/routes/index.tsx"},{page:!0,$component:{src:"src/routes/publications.tsx?pick=default&pick=$css",build:()=>et(()=>import("./publications-bRW8C4Gw.js"),__vite__mapDeps([10,2,1,11,6,12,13])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/publications.tsx?pick=default&pick=$css"].output.path)},path:"/publications",filePath:"/home/claude/site/src/routes/publications.tsx"},{page:!0,$component:{src:"src/routes/research.tsx?pick=default&pick=$css",build:()=>et(()=>import("./research-B7T8EYgk.js"),__vite__mapDeps([14,2,1,5,6,12,15])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/research.tsx?pick=default&pick=$css"].output.path)},path:"/research",filePath:"/home/claude/site/src/routes/research.tsx"},{page:!0,$component:{src:"src/routes/teaching.tsx?pick=default&pick=$css",build:()=>et(()=>import("./teaching-vHXRYzNP.js"),__vite__mapDeps([16,2,1,6,12])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/teaching.tsx?pick=default&pick=$css"].output.path)},path:"/teaching",filePath:"/home/claude/site/src/routes/teaching.tsx"},{page:!0,$component:{src:"src/routes/tools.tsx?pick=default&pick=$css",build:()=>et(()=>import("./tools-UoO1_TuN.js"),__vite__mapDeps([17,2,1,6,18])),import:()=>import(globalThis.MANIFEST.client.inputs["src/routes/tools.tsx?pick=default&pick=$css"].output.path)},path:"/tools",filePath:"/home/claude/site/src/routes/tools.tsx"}],tr=er(Ee.filter(t=>t.page));function er(t){function e(n,r,a,s){const o=Object.values(n).find(l=>a.startsWith(l.id+"/"));return o?(e(o.children||(o.children=[]),r,a.slice(o.id.length)),n):(n.push({...r,id:a,path:a.replace(/\([^)/]+\)/g,"").replace(/\/+/g,"/")}),n)}return t.sort((n,r)=>n.path.length-r.path.length).reduce((n,r)=>e(n,r,r.path,r.path),[])}function nr(t){return t.$HEAD||t.$GET||t.$POST||t.$PUT||t.$PATCH||t.$DELETE}qn({routes:Ee.reduce((t,e)=>{if(!nr(e))return t;let n=e.path.replace(/\([^)/]+\)/g,"").replace(/\/+/g,"/").replace(/\*([^/]*)/g,(r,a)=>`**:${a}`).split("/").map(r=>r.startsWith(":")||r.startsWith("*")?r:encodeURIComponent(r)).join("/");if(/:[^/]*\?/g.test(n))throw new Error(`Optional parameters are not supported in API routes: ${n}`);if(t[n])throw new Error(`Duplicate API routes for "${n}" found at "${t[n].route.path}" and "${e.path}"`);return t[n]={route:e},t},{})});function rr(){function t(n){return{...n,...n.$$route?n.$$route.require().route:void 0,info:{...n.$$route?n.$$route.require().route.info:{},filesystem:!0},component:n.$component&&Bn(n.$component,globalThis.MANIFEST.client,globalThis.MANIFEST.ssr),children:n.children?n.children.map(t):void 0}}return tr.map(t)}let se;const ar=()=>se||(se=rr()),sr=`<g transform="translate(576 333.5) rotate(-5.20) scale(2.10 2.10)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-13 -21H13V0H-13Z" fill="#26292b" stroke-width="2.400">
</path>
<path d="M-5 -22C-5 -26 5 -26 5 -22" stroke-width="2">
</path>
<path d="M-10.500 -13.500H10.500V-2H-10.500Z" fill="#8b9390" stroke="none">
</path>
<path d="M-7 -13.500V-2M-3.500 -13.500V-2M0 -13.500V-2M3.500 -13.500V-2M7 -13.500V-2" stroke="#26292b" stroke-width=".9">
</path>
<path d="M-9 -17.500H-8.900M-5 -17.500H-4.900M-1 -17.500H-0.900" stroke="#c3c9c6" stroke-width="2.200">
</path>
<path d="M9 -17.500H9.100" stroke="#e2935c" stroke-width="2.600">
</path>
</g>
<g transform="translate(656 327.4) rotate(-3.56) scale(2.10 2.10)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-12 -4H7" stroke-width="7">
</path>
<path d="M-2 -11L13 -14L15 0" stroke-width="5">
</path>
<path d="M-3 -12L-3 -27" stroke-width="10">
</path>
<path d="M-4 -13C-13 -14 -9 1 -16 0.500C-20 0 -19 -8 -24 -8" stroke-width="1.500">
</path>
<circle cx="-1" cy="-40" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M-1 -28L10 -23L22 -25.500" stroke-width="3.400">
</path>
<g transform="translate(7 -17.500) rotate(-30) scale(1.18)">
<path d="M6 0H28" stroke-width="2.800">
</path>
<path d="M28 -1.800L36 -4V0.500L28 1.800Z" fill="#26292b" stroke-width="1.200">
</path>
<path d="M-11 0C-11 -6.500 -6 -8.500 -2 -6.200C1 -5 3 -8.500 8 -8C6.500 -5.500 6 -3.500 7 -1.800V1.800C6 3.500 6.500 5 7 7C3 7.500 1 5 -2 6.200C-6 8.500 -11 6.500 -11 0Z" fill="#e2935c" stroke-width="2">
</path>
<path d="M-5.500 -2.300V2.300M0 -2.300V2.300" stroke-width="1.700">
</path>
</g>
<path d="M-6 -27L-9 -18L1 -14.500" stroke-width="3.400">
</path>
</g>
<g transform="translate(752 323.1) rotate(-1.60) scale(2.10 2.10)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-9 1L9 -3M-9 -3L9 1" stroke-width="3.600">
</path>
<path class="flame" d="M0 -4C-8 -4 -9 -11 -5 -16C-4 -13.500 -2.500 -13 -2 -14C-3 -19 0 -23 2 -26C2 -21 8 -17 8 -11C8 -7 5 -4 0 -4Z" fill="#e2935c" stroke="none">
</path>
<path class="flame two" d="M0.500 -4C-3 -4 -4 -7.500 -2 -10C-1 -9 0 -10 0.500 -13C2 -10.500 4.500 -9.500 4.500 -7.500C4.500 -5.500 3 -4 0.500 -4Z" fill="#eecdb1" stroke="none">
</path>
</g>
<g transform="translate(905 323.0) rotate(1.53) scale(2.10 2.10)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 -45L-12 0M0 -45L12 0M0 -45V-3" stroke-width="2.600">
</path>
<g transform="translate(0 -45) rotate(-22.0)">
<path d="M-21 -3H-8V3H-21ZM-9 -4.600H26V4.600H-9ZM24 -6.200H32V6.200H24Z" fill="#26292b" stroke="none">
</path>
<path d="M-2 -7.500H10" stroke-width="2">
</path>
</g>
</g>
`,or=`<g transform="translate(92 270.4) rotate(-7.86) scale(1.20 1.20)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-13 -21H13V0H-13Z" fill="#26292b" stroke-width="2.400">
</path>
<path d="M-5 -22C-5 -26 5 -26 5 -22" stroke-width="2">
</path>
<path d="M-10.500 -13.500H10.500V-2H-10.500Z" fill="#8b9390" stroke="none">
</path>
<path d="M-7 -13.500V-2M-3.500 -13.500V-2M0 -13.500V-2M3.500 -13.500V-2M7 -13.500V-2" stroke="#26292b" stroke-width=".9">
</path>
<path d="M-9 -17.500H-8.900M-5 -17.500H-4.900M-1 -17.500H-0.900" stroke="#c3c9c6" stroke-width="2.200">
</path>
<path d="M9 -17.500H9.100" stroke="#e2935c" stroke-width="2.600">
</path>
</g>
<g transform="translate(138 265.3) rotate(-4.91) scale(1.20 1.20)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-12 -4H7" stroke-width="7">
</path>
<path d="M-2 -11L13 -14L15 0" stroke-width="5">
</path>
<path d="M-3 -12L-3 -27" stroke-width="10">
</path>
<path d="M-4 -13C-13 -14 -9 1 -16 0.500C-20 0 -19 -8 -24 -8" stroke-width="1.500">
</path>
<circle cx="-1" cy="-40" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M-1 -28L10 -23L22 -25.500" stroke-width="3.400">
</path>
<g transform="translate(7 -17.500) rotate(-30) scale(1.18)">
<path d="M6 0H28" stroke-width="2.800">
</path>
<path d="M28 -1.800L36 -4V0.500L28 1.800Z" fill="#26292b" stroke-width="1.200">
</path>
<path d="M-11 0C-11 -6.500 -6 -8.500 -2 -6.200C1 -5 3 -8.500 8 -8C6.500 -5.500 6 -3.500 7 -1.800V1.800C6 3.500 6.500 5 7 7C3 7.500 1 5 -2 6.200C-6 8.500 -11 6.500 -11 0Z" fill="#e2935c" stroke-width="2">
</path>
<path d="M-5.500 -2.300V2.300M0 -2.300V2.300" stroke-width="1.700">
</path>
</g>
<path d="M-6 -27L-9 -18L1 -14.500" stroke-width="3.400">
</path>
</g>
<g transform="translate(194 262.2) rotate(-1.34) scale(1.20 1.20)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-9 1L9 -3M-9 -3L9 1" stroke-width="3.600">
</path>
<path class="flame" d="M0 -4C-8 -4 -9 -11 -5 -16C-4 -13.500 -2.500 -13 -2 -14C-3 -19 0 -23 2 -26C2 -21 8 -17 8 -11C8 -7 5 -4 0 -4Z" fill="#e2935c" stroke="none">
</path>
<path class="flame two" d="M0.500 -4C-3 -4 -4 -7.500 -2 -10C-1 -9 0 -10 0.500 -13C2 -10.500 4.500 -9.500 4.500 -7.500C4.500 -5.500 3 -4 0.500 -4Z" fill="#eecdb1" stroke="none">
</path>
</g>
<g transform="translate(284 264.6) rotate(4.40) scale(1.20 1.20)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 -45L-12 0M0 -45L12 0M0 -45V-3" stroke-width="2.600">
</path>
<g transform="translate(0 -45) rotate(-71.6)">
<path d="M-21 -3H-8V3H-21ZM-9 -4.600H26V4.600H-9ZM24 -6.200H32V6.200H24Z" fill="#26292b" stroke="none">
</path>
<path d="M-2 -7.500H10" stroke-width="2">
</path>
</g>
</g>
`,lr=`<g transform="translate(82 654.9) rotate(-10.32) scale(1.20)">
<path d="M-16 38L-14 -46H14L16 38Z" fill="#26292b">
</path>
<path d="M-19 -45H19L0 -61Z" fill="#26292b">
</path>
<path d="M-4.500 -31h9v11h-9z" fill="#e2935c">
</path>
<path d="M0 -56V-116" stroke="#26292b" stroke-width="4.500">
</path>
<path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke="#26292b" stroke-width="2.200">
</path>
<g transform="translate(0 -115)" stroke="#26292b" stroke-linecap="round">
<g class="beam" style="animation-delay: -24.0s">
<path d="M-33 0H33" stroke-width="6">
</path>
<g transform="translate(-33 0)">
<path class="arm1" style="transform: rotate(-90deg); animation-delay: -24.0s" d="M0 0H25" stroke-width="5">
</path>
</g>
<g transform="translate(33 0)">
<path class="arm2" style="transform: rotate(-90deg); animation-delay: -24.0s" d="M0 0H25" stroke-width="5">
</path>
</g>
</g>
<circle r="4.500" fill="#26292b" stroke="none">
</circle>
</g>
</g>
`,ir=`<path d="M707.8 440.4L709.1 469.4Q710.0 490.1 730.6 489.4A1156.0 1156.0 0 0 1 755.8 489.0Q776.5 489.1 776.8 468.4L777.2 439.4" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M791.0 439.6L790.3 468.7Q789.8 489.4 810.5 490.1A1156.0 1156.0 0 0 1 855.2 492.9Q875.8 494.8 877.9 474.2L880.8 445.3" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M892.4 446.5L889.2 475.4Q886.9 496.0 907.5 498.4A1156.0 1156.0 0 0 1 1021.9 519.1Q1042.1 523.9 1047.1 503.9L1054.2 475.7" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M606.5 449.1L608.9 468.0Q611.5 488.5 632.1 486.0A1166.0 1166.0 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116.0 1116.0 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086.0 1086.0 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479.0" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M1073.3 480.7L1068.3 499.1Q1062.9 519.0 1082.9 524.6A1166.0 1166.0 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.0">
</path>
<path d="M516.3 470.0L512.3 450.9M556.9 462.3L553.6 443.0" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4">
</path>
<path d="M475.8 459.0A1219.5 1219.5 0 0 1 579.0 439.0" fill="none" stroke="#26292b" stroke-linecap="butt" stroke-linejoin="round" stroke-width="21.3">
</path>
<path d="M475.8 459.0A1219.5 1219.5 0 0 1 579.0 439.0" fill="none" stroke="#f7f7f5" stroke-linecap="butt" stroke-linejoin="round" stroke-width="15.6">
</path>
<clipPath id="d-tube1280">
<path d="M454.6 453.6A1229.9 1229.9 0 0 1 594.0 426.4L596.8 446.9A1209.2 1209.2 0 0 0 459.7 473.7Z">
</path>
</clipPath>
<g clip-path="url(#d-tube1280)">
<g class="packet dg0" style="offset-path: path('M409.6 476.9A1219.5 1219.5 0 0 1 686.5 427.7'); offset-distance: 45.0%">
<g transform="scale(1.15)">
<path d="M-17 -3.200H-25M-17 0H-31M-17 3.200H-25" stroke="#8d9592" stroke-width="1.500" stroke-linecap="round" fill="none">
</path>
<rect x="-9" y="-3.800" width="18" height="7.600" fill="#e2935c" stroke="#26292b" stroke-width="1.500">
</rect>
<path d="M-9 -5V5M9 -5V5" stroke="#26292b" stroke-width="3.600" stroke-linecap="round">
</path>
</g>
</g>
</g>
<path d="M514.9 463.3L509.8 438.5M555.8 455.5L551.5 430.6" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4">
</path>
<g transform="translate(531.0 436.6) rotate(-10.73) scale(1.15)">
<path d="M0 1V-6" stroke="#26292b" stroke-width="3.200">
</path>
<circle cy="-13" r="8" fill="#f7f7f5" stroke="#26292b" stroke-width="2.600">
</circle>
<path d="M-4.600 -10.500A5.200 5.200 0 0 1 -3.700 -16.700M4.600 -10.500A5.200 5.200 0 0 0 3.700 -16.700" stroke="#8d9592" stroke-width="1.200" fill="none">
</path>
<path class="needle" d="M0 -13L3.600 -16.600" stroke="#c9682f" stroke-width="2" stroke-linecap="round">
</path>
<circle cy="-13" r="1.500" fill="#26292b">
</circle>
</g>
<path d="M286.0 542.6L241.8 439.7Q337.2 432.5 432.7 368.3L462.0 482.6" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5">
</path>
<g transform="translate(286 542.6) rotate(-23.27)">
<path d="M0 2.3V-112.0" stroke="#26292b" stroke-width="6.3">
</path>
<path d="M-17.2 -94.1H17.2" stroke="#26292b" stroke-width="4.6">
</path>
<path d="M-14.9 -94.1v-8.0M14.9 -94.1v-8.0" stroke="#26292b" stroke-width="4.6">
</path>
<circle cy="-112.0" r="5.3" fill="#26292b">
</circle>
</g>
<g transform="translate(462 482.6) rotate(-14.38)">
<path d="M0 2.3V-118.0" stroke="#26292b" stroke-width="6.3">
</path>
<path d="M-17.2 -99.1H17.2" stroke="#26292b" stroke-width="4.6">
</path>
<path d="M-14.9 -99.1v-8.0M14.9 -99.1v-8.0" stroke="#26292b" stroke-width="4.6">
</path>
<circle cy="-118.0" r="5.3" fill="#26292b">
</circle>
</g>
<g transform="translate(261.7 528.8) rotate(-177.3) scale(1.15)" fill="#26292b">
<path d="M0 -2.200H22V2.200H0ZM20 -3.300H38V3.300H20ZM36 -4.600H40.500V4.600H36Z">
</path>
</g>
<g transform="translate(286.0 542.6) rotate(-23.27) scale(1.15)">
<path d="M-20 5V-21H20V5Z" fill="#26292b">
</path>
<path d="M-25 -20H25L17 -31H-17Z" fill="#26292b">
</path>
<path d="M-12 -14h8v9h-8z" fill="#e2935c">
</path>
<path d="M4 -14h8v9h-8z" fill="#e2935c">
</path>
</g>
<g transform="translate(462.0 482.6) rotate(-14.38) scale(1.15)">
<path d="M-20 5V-21H20V5Z" fill="#26292b">
</path>
<path d="M-25 -20H25L17 -31H-17Z" fill="#26292b">
</path>
<path d="M-12 -14h8v9h-8z" fill="#e2935c">
</path>
<path d="M4 -14h8v9h-8z" fill="#e2935c">
</path>
</g>
<g transform="translate(812 446.1) rotate(2.48) scale(1.40)">
<rect x="-31" y="-13.500" width="44" height="15" rx="1.800" fill="#26292b">
</rect>
<rect x="-27" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-27" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-22" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-22" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-17" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-17" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<path d="M-9 -9V-2M-5 -9V-2" stroke="#c3c9c6" stroke-width="1.300">
</path>
<rect class="lamp" style="animation-duration: 5s" x="-27" y="-10" width="2.800" height="2.800" fill="#e2935c">
</rect>
<path class="zz" style="animation-delay: -0s" transform="translate(-25 -24) scale(0.65)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="2.92" stroke-linecap="round" stroke-linejoin="round">
</path>
<path class="zz" style="animation-delay: -1s" transform="translate(-29 -34) scale(0.85)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="2.24" stroke-linecap="round" stroke-linejoin="round">
</path>
<path class="zz" style="animation-delay: -2s" transform="translate(-26 -47) scale(1.1)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="1.73" stroke-linecap="round" stroke-linejoin="round">
</path>
</g>
<g transform="translate(812 446.1) rotate(4.16) scale(1.40)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 -13L13 -17L16 0H20" stroke-width="5">
</path>
<path d="M0 -15L-1 -30" stroke-width="10">
</path>
<path d="M0 -30L9 -24L17 -30" stroke-width="3.4">
</path>
<path d="M14 -28L41 -46" stroke-width="1.5">
</path>
<rect x="37" y="-50.500" width="8" height="6.500" rx="2.200" fill="#fff8ec" stroke-width="1.400" transform="rotate(-28 41 -47)">
</rect>
<circle cx="1" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g class="packet dg1" style="offset-path: path('M1202.1 471.6L1125.3 214.4'); offset-distance: 11.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g class="packet dg2" style="offset-path: path('M1202.1 471.6L1125.3 214.4'); offset-distance: 36.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g class="packet dg3" style="offset-path: path('M1202.1 471.6L1125.3 214.4'); offset-distance: 61.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g transform="translate(1202.1 471.6) rotate(-16.63) scale(1.38)">
<path d="M-15 -9L0 -33L15 -9" fill="none" stroke="#26292b" stroke-width="2.200" stroke-linejoin="round">
</path>
<path d="M-29 -13Q-24 4 0 4T29 -13Q0 -5 -29 -13Z" fill="#26292b" stroke="#26292b" stroke-width="2" stroke-linejoin="round">
</path>
<circle cy="-33" r="3.600" fill="#e2935c" stroke="#26292b" stroke-width="1.800">
</circle>
</g>
<g class="packet morse" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="8.51 66.69 0.01 10.12 8.51 80.25 0.01 10.12 0.01 65.87 0.01 10.12 8.51 10.12 8.51 10.12 0.01 52.31 0.01 10.12 8.51 10.12" style="stroke-dashoffset: 3354.45px">
<path d="M274.6 516.2L241.8 439.7Q337.2 432.5 432.7 368.3L454.9 454.7" stroke="#26292b" stroke-width="8.05">
</path>
<path d="M274.6 516.2L241.8 439.7Q337.2 432.5 432.7 368.3L454.9 454.7" stroke="#e2935c" stroke-width="4.83">
</path>
</g>
<g class="packet dg5" style="offset-path: path('M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116.0 1116.0 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3L1073.3 480.7L1068.3 499.1Q1062.9 519.0 1082.9 524.6A1166.0 1166.0 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9'); offset-distance: 11.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g class="packet dg6" style="offset-path: path('M592.6 450.9L602.2 519.3Q605.1 539.8 625.6 537.1A1116.0 1116.0 0 0 1 1018.1 559.3Q1038.2 564.2 1043.3 544.2L1060.6 477.3L1073.3 480.7L1068.3 499.1Q1062.9 519.0 1082.9 524.6A1166.0 1166.0 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9'); offset-distance: 36.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g class="packet dg7" style="offset-path: path('M606.5 449.1L608.9 468.0Q611.5 488.5 632.1 486.0A1166.0 1166.0 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3L698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086.0 1086.0 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479.0L1073.3 480.7L1068.3 499.1Q1062.9 519.0 1082.9 524.6A1166.0 1166.0 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9'); offset-distance: 96.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g class="packet dg8" style="offset-path: path('M606.5 449.1L608.9 468.0Q611.5 488.5 632.1 486.0A1166.0 1166.0 0 0 1 672.1 482.3Q692.8 480.9 691.6 460.3L690.5 441.3L698.6 440.8L703.6 539.7Q704.7 560.4 725.3 559.6A1086.0 1086.0 0 0 1 1016.4 589.7Q1036.4 594.8 1041.7 574.8L1066.9 479.0L1073.3 480.7L1068.3 499.1Q1062.9 519.0 1082.9 524.6A1166.0 1166.0 0 0 1 1162.3 550.6Q1181.7 557.9 1189.2 538.6L1196.1 520.9'); offset-distance: 21.2%">
<rect x="-4.8" y="-4.8" width="9.7" height="9.7" rx="1.6" fill="#e2935c" stroke="#26292b" stroke-width="1.8">
</rect>
</g>
<g transform="translate(1194 526.2) rotate(8.48) scale(1.38)">
<path d="M-13 9L-4 -36H4L13 9Z" fill="#26292b">
</path>
</g>
<g class="hidden-router" transform="translate(897.6 567.7) rotate(7.28) scale(0.97) translate(0 17)">
<path d="M-11.500 5V-38H11.500V5Z" fill="#26292b">
</path>
<rect class="lamp" style="animation-delay: -4.10s" x="-7.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.33s" x="-1.5" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="-7.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.74s" x="-1.5" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.97s" x="4.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.15s" x="-1.5" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -7.38s" x="4.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="rotate(-7.76 598 456.0)">
<g transform="translate(598.0 459.4) scale(1.30)">
<path d="M-1.500 0V-46H1V0Z" fill="#d5d8d6">
</path>
<path d="M-18.500 0V-46H-1V0ZM0.500 0V-46H18.500V0Z" fill="#26292b">
</path>
<circle cx="-10" cy="-38" r="5" fill="#f7f7f5">
</circle>
<circle cx="-10" cy="-38" r="1.600" fill="#26292b">
</circle>
<circle cx="-10" cy="-25" r="5" fill="#f7f7f5">
</circle>
<circle cx="-10" cy="-25" r="1.600" fill="#26292b">
</circle>
<path d="M-15 -12H-5M3 -12H16M3 -8H16" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect class="lamp" style="animation-delay: -2.05s" x="2.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.28s" x="7.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="12.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.69s" x="7.6" y="-34.8" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.92s" x="12.6" y="-34.8" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -2.87s" x="2.6" y="-28.6" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.33s" x="12.6" y="-28.6" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.28s" x="2.6" y="-22.4" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="7.6" y="-22.4" width="3" height="3" fill="#e2935c">
</rect>
</g>
</g>
<g transform="translate(700 446.5) rotate(-2.87) scale(1.15)">
<path d="M-11.500 5V-38H11.500V5Z" fill="#26292b">
</path>
<rect class="lamp" style="animation-delay: -2.05s" x="-7.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.28s" x="-1.5" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="4.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.69s" x="-1.5" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.92s" x="4.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -2.87s" x="-7.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.33s" x="4.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="translate(886 451.6) rotate(6.03) scale(1.21)">
<g transform="rotate(9)">
<g transform="translate(0 -27) scale(1.18)">
<path class="fire" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#fff1dc">
</path>
<g transform="translate(1 4) scale(.46)">
<path class="fire" style="animation-delay: -.8s" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#e2935c">
</path>
</g>
</g>
<path d="M-11.500 7V-27L-6 -31L-1 -28L4 -32L11.500 -28V7Z" fill="#26292b">
</path>
<path d="M-7 -22h3.200v3.200h-3.200zM3.500 -22h3.200v3.200h-3.200zM-1.500 -16h3.200v3.200h-3.200z" fill="#6b6462">
</path>
<path d="M-7 -8H7M-7 -4H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
</g>
<g transform="translate(1062 483.6) rotate(14.58) scale(1.15)">
<path d="M-11.500 5V-38H11.500V5Z" fill="#26292b">
</path>
<rect class="lamp" style="animation-delay: -9.43s" x="-1.5" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -10.66s" x="4.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -8.61s" x="-7.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -11.07s" x="4.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -9.02s" x="-7.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -10.25s" x="-1.5" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
`,cr=`<g transform="translate(33 452.0) rotate(-7.47) scale(0.60)">
<path d="M-16 38L-14 -46H14L16 38Z" fill="#26292b">
</path>
<path d="M-19 -45H19L0 -61Z" fill="#26292b">
</path>
<path d="M-4.500 -31h9v11h-9z" fill="#e2935c">
</path>
<path d="M0 -56V-116" stroke="#26292b" stroke-width="4.500">
</path>
<path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke="#26292b" stroke-width="2.200">
</path>
<g transform="translate(0 -115)" stroke="#26292b" stroke-linecap="round">
<g class="beam" style="animation-delay: -24.0s">
<path d="M-33 0H33" stroke-width="6">
</path>
<g transform="translate(-33 0)">
<path class="arm1" style="transform: rotate(-90deg); animation-delay: -24.0s" d="M0 0H25" stroke-width="5">
</path>
</g>
<g transform="translate(33 0)">
<path class="arm2" style="transform: rotate(-90deg); animation-delay: -24.0s" d="M0 0H25" stroke-width="5">
</path>
</g>
</g>
<circle r="4.500" fill="#26292b" stroke="none">
</circle>
</g>
</g>
`,hr=`<path d="M177.3 410.1L179.4 434.3Q180.1 443.4 189.3 442.8A400.0 400.0 0 0 1 191.3 442.6Q200.5 442.2 200.2 433.0L199.4 408.7" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M206.4 408.6L206.8 429.5Q207.0 442.1 219.6 442.0A400.0 400.0 0 0 1 240.0 442.8Q252.6 443.9 253.8 431.3L255.8 410.5" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M262.9 411.3L260.5 432.0Q259.1 444.6 271.6 446.2A400.0 400.0 0 0 1 290.1 449.3Q302.5 451.9 305.3 439.6L309.9 419.2" fill="none" stroke="#a3aaa7" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M171.0 410.6L175.2 453.3Q176.5 465.9 189.0 464.8A378.0 378.0 0 0 1 289.0 471.5Q301.3 474.2 304.2 462.0L314.1 420.2" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350.0 350.0 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M321.2 422.0L317.1 437.7Q314.4 448.6 325.2 451.5A406.0 406.0 0 0 1 328.9 452.6Q339.6 455.9 343.0 445.2L348.1 429.8" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">
</path>
<path d="M156.8 415.8L155.2 404.0" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1">
</path>
<path d="M145.4 405.5A441.9 441.9 0 0 1 160.8 403.3" fill="none" stroke="#26292b" stroke-linecap="butt" stroke-linejoin="round" stroke-width="12.9">
</path>
<path d="M145.4 405.5A441.9 441.9 0 0 1 160.8 403.3" fill="none" stroke="#f7f7f5" stroke-linecap="butt" stroke-linejoin="round" stroke-width="9.5">
</path>
<clipPath id="p-tube390">
<path d="M132.7 401.2A448.2 448.2 0 0 1 170.2 395.9L171.5 408.5A435.6 435.6 0 0 0 135.0 413.6Z">
</path>
</clipPath>
<g clip-path="url(#p-tube390)">
<g class="packet pg0" style="offset-path: path('M121.0 410.0A441.9 441.9 0 0 1 195.1 400.5'); offset-distance: 45.0%">
<g transform="scale(0.7)">
<path d="M-17 -3.200H-25M-17 0H-31M-17 3.200H-25" stroke="#8d9592" stroke-width="1.500" stroke-linecap="round" fill="none">
</path>
<rect x="-9" y="-3.800" width="18" height="7.600" fill="#e2935c" stroke="#26292b" stroke-width="1.500">
</rect>
<path d="M-9 -5V5M9 -5V5" stroke="#26292b" stroke-width="3.600" stroke-linecap="round">
</path>
</g>
</g>
</g>
<path d="M156.2 411.7L154.2 396.4" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1">
</path>
<path d="M88.0 430.9L66.9 362.0Q94.4 360.4 121.9 342.4L136.0 419.1" fill="none" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5">
</path>
<g transform="translate(88 430.9) rotate(-17.04)">
<path d="M0 1.4V-72.0" stroke="#26292b" stroke-width="3.8">
</path>
<path d="M-10.5 -60.5H10.5" stroke="#26292b" stroke-width="2.8">
</path>
<path d="M-9.1 -60.5v-4.9M9.1 -60.5v-4.9" stroke="#26292b" stroke-width="2.8">
</path>
<circle cy="-72.0" r="3.2" fill="#26292b">
</circle>
</g>
<g transform="translate(136 419.1) rotate(-10.45)">
<path d="M0 1.4V-78.0" stroke="#26292b" stroke-width="3.8">
</path>
<path d="M-10.5 -65.5H10.5" stroke="#26292b" stroke-width="2.8">
</path>
<path d="M-9.1 -65.5v-4.9M9.1 -65.5v-4.9" stroke="#26292b" stroke-width="2.8">
</path>
<circle cy="-78.0" r="3.2" fill="#26292b">
</circle>
</g>
<g transform="translate(74.1 422.2) rotate(-142.2) scale(0.70)" fill="#26292b">
<path d="M0 -2.200H22V2.200H0ZM20 -3.300H38V3.300H20ZM36 -4.600H40.500V4.600H36Z">
</path>
</g>
<g transform="translate(88.0 430.9) rotate(-17.04) scale(0.70)">
<path d="M-20 5V-21H20V5Z" fill="#26292b">
</path>
<path d="M-25 -20H25L17 -31H-17Z" fill="#26292b">
</path>
<path d="M-12 -14h8v9h-8z" fill="#e2935c">
</path>
<path d="M4 -14h8v9h-8z" fill="#e2935c">
</path>
</g>
<g transform="translate(136.0 419.1) rotate(-10.45) scale(0.70)">
<path d="M-20 5V-21H20V5Z" fill="#26292b">
</path>
<path d="M-25 -20H25L17 -31H-17Z" fill="#26292b">
</path>
<path d="M-12 -14h8v9h-8z" fill="#e2935c">
</path>
<path d="M4 -14h8v9h-8z" fill="#e2935c">
</path>
</g>
<g transform="translate(213 412.0) rotate(-0.13) scale(0.85)">
<rect x="-31" y="-13.500" width="44" height="15" rx="1.800" fill="#26292b">
</rect>
<rect x="-27" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-27" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-22" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-22" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-17" y="-10" width="2.800" height="2.800" fill="#6b6462">
</rect>
<rect x="-17" y="-5" width="2.800" height="2.800" fill="#6b6462">
</rect>
<path d="M-9 -9V-2M-5 -9V-2" stroke="#c3c9c6" stroke-width="1.300">
</path>
<rect class="lamp" style="animation-duration: 5s" x="-27" y="-10" width="2.800" height="2.800" fill="#e2935c">
</rect>
<path class="zz" style="animation-delay: -0s" transform="translate(-25 -24) scale(0.65)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="2.92" stroke-linecap="round" stroke-linejoin="round">
</path>
<path class="zz" style="animation-delay: -1s" transform="translate(-29 -34) scale(0.85)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="2.24" stroke-linecap="round" stroke-linejoin="round">
</path>
<path class="zz" style="animation-delay: -2s" transform="translate(-26 -47) scale(1.1)" d="M0 0H7L0 8.500H7" fill="none" stroke="#26292b" stroke-width="1.73" stroke-linecap="round" stroke-linejoin="round">
</path>
</g>
<g transform="translate(213 412.0) rotate(2.71) scale(0.85)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 -13L13 -17L16 0H20" stroke-width="5">
</path>
<path d="M0 -15L-1 -30" stroke-width="10">
</path>
<path d="M0 -30L9 -24L17 -30" stroke-width="3.4">
</path>
<path d="M14 -28L41 -46" stroke-width="1.5">
</path>
<rect x="37" y="-50.500" width="8" height="6.500" rx="2.200" fill="#fff8ec" stroke-width="1.400" transform="rotate(-28 41 -47)">
</rect>
<circle cx="1" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g class="packet pg1" style="offset-path: path('M351.2 399.8L328.1 240.3'); offset-distance: 11.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g class="packet pg2" style="offset-path: path('M351.2 399.8L328.1 240.3'); offset-distance: 36.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g class="packet pg3" style="offset-path: path('M351.2 399.8L328.1 240.3'); offset-distance: 61.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g transform="translate(351.2 399.8) rotate(-8.26) scale(0.84)">
<path d="M-15 -9L0 -33L15 -9" fill="none" stroke="#26292b" stroke-width="2.200" stroke-linejoin="round">
</path>
<path d="M-29 -13Q-24 4 0 4T29 -13Q0 -5 -29 -13Z" fill="#26292b" stroke="#26292b" stroke-width="2" stroke-linejoin="round">
</path>
<circle cy="-33" r="3.600" fill="#e2935c" stroke="#26292b" stroke-width="1.800">
</circle>
</g>
<g class="packet morse" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0.01 74.68 0.01 6.16 0.01 6.16 0.01 6.16 0.01 74.68 0.01 6.16" style="stroke-dashoffset: 1524.27px">
<path d="M82.9 414.1L66.9 362.0Q94.4 360.4 121.9 342.4L132.8 401.9" stroke="#26292b" stroke-width="4.90">
</path>
<path d="M82.9 414.1L66.9 362.0Q94.4 360.4 121.9 342.4L132.8 401.9" stroke="#e2935c" stroke-width="2.94">
</path>
</g>
<g class="packet pg5" style="offset-path: path('M171.0 410.6L175.2 453.3Q176.5 465.9 189.0 464.8A378.0 378.0 0 0 1 289.0 471.5Q301.3 474.2 304.2 462.0L314.1 420.2L321.2 422.0L317.1 437.7Q314.4 448.6 325.2 451.5A406.0 406.0 0 0 1 328.9 452.6Q339.6 455.9 343.0 445.2L348.1 429.8'); offset-distance: 11.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g class="packet pg6" style="offset-path: path('M171.0 410.6L175.2 453.3Q176.5 465.9 189.0 464.8A378.0 378.0 0 0 1 289.0 471.5Q301.3 474.2 304.2 462.0L314.1 420.2L321.2 422.0L317.1 437.7Q314.4 448.6 325.2 451.5A406.0 406.0 0 0 1 328.9 452.6Q339.6 455.9 343.0 445.2L348.1 429.8'); offset-distance: 36.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g class="packet pg7" style="offset-path: path('M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350.0 350.0 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1L321.2 422.0L317.1 437.7Q314.4 448.6 325.2 451.5A406.0 406.0 0 0 1 328.9 452.6Q339.6 455.9 343.0 445.2L348.1 429.8'); offset-distance: 96.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g class="packet pg8" style="offset-path: path('M166.7 411.1L174.5 481.6Q175.8 494.1 188.4 492.9A350.0 350.0 0 0 1 285.4 499.4Q297.7 502.1 300.7 489.9L317.6 421.1L321.2 422.0L317.1 437.7Q314.4 448.6 325.2 451.5A406.0 406.0 0 0 1 328.9 452.6Q339.6 455.9 343.0 445.2L348.1 429.8'); offset-distance: 21.2%">
<rect x="-2.9" y="-2.9" width="5.9" height="5.9" rx="1.0" fill="#e2935c" stroke="#26292b" stroke-width="1.1">
</rect>
</g>
<g transform="translate(347 433.1) rotate(7.21) scale(0.84)">
<path d="M-13 9L-4 -36H4L13 9Z" fill="#26292b">
</path>
</g>
<g class="hidden-router" transform="translate(253.1 494.2) rotate(6.41) scale(0.59) translate(0 17)">
<path d="M-11.500 5V-38H11.500V5Z" fill="#26292b">
</path>
<rect class="lamp" style="animation-delay: -4.10s" x="-7.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.33s" x="-1.5" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="-7.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.74s" x="-1.5" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.97s" x="4.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.15s" x="-1.5" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -7.38s" x="4.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="rotate(-5.61 172 414.1)">
<g transform="translate(172.0 416.2) scale(0.79)">
<path d="M-1.500 0V-46H1V0Z" fill="#d5d8d6">
</path>
<path d="M-18.500 0V-46H-1V0ZM0.500 0V-46H18.500V0Z" fill="#26292b">
</path>
<circle cx="-10" cy="-38" r="5" fill="#f7f7f5">
</circle>
<circle cx="-10" cy="-38" r="1.600" fill="#26292b">
</circle>
<circle cx="-10" cy="-25" r="5" fill="#f7f7f5">
</circle>
<circle cx="-10" cy="-25" r="1.600" fill="#26292b">
</circle>
<path d="M-15 -12H-5M3 -12H16M3 -8H16" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect class="lamp" style="animation-delay: -2.05s" x="2.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.28s" x="7.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="12.6" y="-41.0" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.69s" x="7.6" y="-34.8" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.92s" x="12.6" y="-34.8" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -2.87s" x="2.6" y="-28.6" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -5.33s" x="12.6" y="-28.6" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -3.28s" x="2.6" y="-22.4" width="3" height="3" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -4.51s" x="7.6" y="-22.4" width="3" height="3" fill="#e2935c">
</rect>
</g>
</g>
<g transform="translate(259 414.4) rotate(6.01) scale(0.73)">
<g transform="rotate(9)">
<g transform="translate(0 -27) scale(1.18)">
<path class="fire" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#fff1dc">
</path>
<g transform="translate(1 4) scale(.46)">
<path class="fire" style="animation-delay: -.8s" d="M0 -34C4 -25 14 -20 14 -9C14 -1 8 4 0 4S-14 -1 -14 -9C-14 -15 -9 -18 -8 -25C-5 -21 -3 -20 -3 -16C1 -22 2 -28 0 -34Z" fill="#e2935c">
</path>
</g>
</g>
<path d="M-11.500 7V-27L-6 -31L-1 -28L4 -32L11.500 -28V7Z" fill="#26292b">
</path>
<path d="M-7 -22h3.200v3.200h-3.200zM3.500 -22h3.200v3.200h-3.200zM-1.500 -16h3.200v3.200h-3.200z" fill="#6b6462">
</path>
<path d="M-7 -8H7M-7 -4H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
</g>
<g transform="translate(314 423.8) rotate(13.45) scale(0.70)">
<path d="M-11.500 5V-38H11.500V5Z" fill="#26292b">
</path>
<rect class="lamp" style="animation-delay: -6.15s" x="-7.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -8.61s" x="4.0" y="-32.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.56s" x="-7.0" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -7.79s" x="-1.5" y="-26.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -6.97s" x="-7.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -8.20s" x="-1.5" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<rect class="lamp" style="animation-delay: -9.43s" x="4.0" y="-20.0" width="3.200" height="3.200" fill="#e2935c">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
`,dr=`<g transform="translate(800 322.2) rotate(-0.61) scale(2.00 2.00)" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M-3 -31L-10 -24L-4 -18M3 -31L10 -30L15 -37" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#1f2225" stroke="none">
</circle>
</g>
<g transform="translate(905 323.0) rotate(1.53) scale(2.00 2.00)" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 3V-62C0 -74 -17 -74 -17 -63" stroke-width="3.600">
</path>
<path d="M-6 3H6" stroke-width="4">
</path>
<path d="M-22 -58H-12L-13.500 -43H-20.500Z" fill="#e2935c" stroke-width="2.200">
</path>
<path d="M-23 -58L-17 -63.500L-11 -58Z" fill="#1f2225" stroke-width="1.600">
</path>
</g>
`,pr=`<g transform="translate(214 262.0) rotate(-0.06) scale(0.92 0.92)" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M-3 -31L-10 -24L-4 -18M3 -31L10 -30L15 -37" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#1f2225" stroke="none">
</circle>
</g>
<g transform="translate(260 263.1) rotate(2.87) scale(0.92 0.92)" stroke="#1f2225" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 3V-62C0 -74 -17 -74 -17 -63" stroke-width="3.600">
</path>
<path d="M-6 3H6" stroke-width="4">
</path>
<path d="M-22 -58H-12L-13.500 -43H-20.500Z" fill="#e2935c" stroke-width="2.200">
</path>
<path d="M-23 -58L-17 -63.500L-11 -58Z" fill="#1f2225" stroke-width="1.600">
</path>
</g>
`,fr=`<path d="M-18 679L408 307L455 276L489 302L993 740Z" fill="#c6cbc8">
</path>
<path d="M452 723L932 303L985 268L1024 297L1588 795Z" fill="#c6cbc8">
</path>
<path d="M418 860L1078 284L1150 236L1203 276L1977 960Z" fill="#c6cbc8">
</path>
<path d="M617 808L1199 304L1262 262L1308 297L1992 891Z" fill="#c6cbc8">
</path>
<path class="lit" style="animation-delay: 0.6s" transform="translate(455 277) scale(1)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
<path class="lit" style="animation-delay: 1.5s" transform="translate(985 269) scale(1)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
<path class="lit" style="animation-delay: 2.4s" transform="translate(1150 237) scale(1)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
<path class="lit" style="animation-delay: 3.3s" transform="translate(1262 263) scale(1)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
`,ur=`<path d="M522.0 339.0C522.0 355.9 526.0 350.2 543.2 350.2S564.5 351.5 564.5 334.6M579.5 333.2C579.5 348.2 583.1 341.4 627.0 341.4S674.5 341.3 674.5 326.3V302.0Q674.5 293.0 689.5 294.5M566.0 334.5C566.0 366.3 573.6 349.2 733.0 349.2S900.0 354.8 900.0 322.9" stroke="#26292b" stroke-width="2.0" fill="none">
</path>
<g transform="translate(516 339.7) rotate(-6.44) scale(1.50 1.50)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect x="-7" y="-7" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<path transform="translate(2 -52) scale(0.8)" d="M0 0H7L0 8.500H7" stroke-width="2.37" opacity="1">
</path>
<path transform="translate(8 -64) scale(1)" d="M0 0H7L0 8.500H7" stroke-width="1.90" opacity="0.7">
</path>
<path transform="translate(3 -78) scale(1.25)" d="M0 0H7L0 8.500H7" stroke-width="1.52" opacity="0.4">
</path>
</g>
<g transform="translate(572 333.9) rotate(-5.29) scale(1.50 1.50)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="translate(712 324.5) rotate(-2.42) scale(1.50 1.50)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M6 -4L-5 -15L-12 0" stroke-width="5">
</path>
<path d="M7 -6L9 -20" stroke-width="10">
</path>
<path d="M8 -20L3 -14L-5 -19" stroke-width="3.400">
</path>
<circle cx="7" cy="-33" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M-15 -20.500H-3" stroke-width="2.600">
</path>
<path d="M-15 -20.500L-20 -31" stroke-width="2.600">
</path>
</g>
<g transform="translate(900 322.9) rotate(1.43) scale(1.06 1.06)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-15 3L-14 -46H14L15 3Z" fill="#26292b" stroke="none">
</path>
<path d="M-19 -45H19L0 -61Z" fill="#26292b" stroke="none">
</path>
<path d="M-4.500 -31h9v11h-9z" fill="#e2935c" stroke="none">
</path>
<path d="M0 -56V-116" stroke-width="4.500">
</path>
<path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke-width="2.200">
</path>
<g transform="translate(0 -115)">
<path d="M-33 0H33" stroke-width="6">
</path>
<path d="M-33 0V-25M33 0V-25" stroke-width="5">
</path>
</g>
</g>
<g transform="translate(1056 331.1) rotate(4.63) scale(1.10 1.10)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 3V-92" stroke-width="4">
</path>
<path d="M2 -89C14 -97 24 -81 36 -87C44 -91 48 -91 52 -89V-59C46 -61 42 -60 36 -57C24 -51 14 -67 2 -59Z" fill="#e2935c" stroke-width="3.600">
</path>
</g>
`,gr=`<path d="M-246 453L-12 249L14 232L33 246L309 486Z" fill="#c6cbc8">
</path>
<path d="M58 421L268 241L290 226L306 239L552 449Z" fill="#c6cbc8">
</path>
<path d="M43 502L349 238L382 216L406 234L766 546Z" fill="#c6cbc8">
</path>
<path class="lit" style="animation-delay: 0.6s" transform="translate(14 233) scale(0.62)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
<path class="lit" style="animation-delay: 1.5s" transform="translate(290 227) scale(0.62)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
<path class="lit" style="animation-delay: 2.4s" transform="translate(382 217) scale(0.62)" d="M0 0C-5 0 -6 -5 -3 -8C-2 -10 -1 -11 0 -15C4 -11 6 -8 5 -4C4.500 -1 3 0 0 0Z" fill="#e2935c">
</path>
`,kr=`<path d="M47.5 277.7C47.5 287.6 49.9 283.4 59.6 283.4S71.6 283.4 71.6 273.5M80.4 272.1C80.4 280.9 82.5 275.9 104.0 275.9S127.5 275.1 127.5 266.3V250.9Q127.5 245.5 136.5 246.4M72.5 273.4C72.5 292.1 77.0 278.8 158.2 278.8S244.0 281.2 244.0 262.5" stroke="#26292b" stroke-width="1.2" fill="none">
</path>
<g transform="translate(44 278.4) rotate(-10.95) scale(0.88 0.88)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect x="-7" y="-7" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<path transform="translate(2 -52) scale(0.8)" d="M0 0H7L0 8.500H7" stroke-width="2.37" opacity="1">
</path>
<path transform="translate(8 -64) scale(1)" d="M0 0H7L0 8.500H7" stroke-width="1.90" opacity="0.7">
</path>
<path transform="translate(3 -78) scale(1.25)" d="M0 0H7L0 8.500H7" stroke-width="1.52" opacity="0.4">
</path>
</g>
<g transform="translate(76 272.8) rotate(-8.88) scale(0.88 0.88)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="translate(150 264.4) rotate(-4.14) scale(0.90 0.90)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M6 -4L-5 -15L-12 0" stroke-width="5">
</path>
<path d="M7 -6L9 -20" stroke-width="10">
</path>
<path d="M8 -20L3 -14L-5 -19" stroke-width="3.400">
</path>
<circle cx="7" cy="-33" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M-15 -20.500H-3" stroke-width="2.600">
</path>
<path d="M-15 -20.500L-20 -31" stroke-width="2.600">
</path>
</g>
<g transform="translate(244 262.5) rotate(1.85) scale(0.58 0.58)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-15 3L-14 -46H14L15 3Z" fill="#26292b" stroke="none">
</path>
<path d="M-19 -45H19L0 -61Z" fill="#26292b" stroke="none">
</path>
<path d="M-4.500 -31h9v11h-9z" fill="#e2935c" stroke="none">
</path>
<path d="M0 -56V-116" stroke-width="4.500">
</path>
<path d="M-5 -68H5M-5 -78H5M-5 -88H5M-5 -98H5" stroke-width="2.200">
</path>
<g transform="translate(0 -115)">
<path d="M-33 0H33" stroke-width="6">
</path>
<path d="M-33 0V-25M33 0V-25" stroke-width="5">
</path>
</g>
</g>
<g transform="translate(332 269.6) rotate(7.47) scale(0.64 0.64)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M0 3V-92" stroke-width="4">
</path>
<path d="M2 -89C14 -97 24 -81 36 -87C44 -91 48 -91 52 -89V-59C46 -61 42 -60 36 -57C24 -51 14 -67 2 -59Z" fill="#e2935c" stroke-width="3.600">
</path>
</g>
`,yr=`<g transform="translate(556 335.4) rotate(-5.62) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-30 0L-24 -20M30 0L24 -20" stroke-width="3.600">
</path>
<rect x="-36" y="-62" width="72" height="44" rx="2.500" fill="#26292b" stroke="none">
</rect>
<path d="M-24 -30L-6 -50L10 -34L24 -52" stroke="#f7f7f5" stroke-width="2">
</path>
<path d="M-24 -30L10 -34" stroke="#8b9390" stroke-width="1.600" stroke-dasharray="2.500 3.500">
</path>
<circle cx="-24" cy="-30" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="-6" cy="-50" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="10" cy="-34" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="24" cy="-52" r="3.400" fill="#e2935c" stroke="#26292b" stroke-width="1">
</circle>
</g>
<g transform="translate(672 326.5) rotate(-3.23) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M-3 -31L-13 -35L-24 -42M3 -31L10 -24L4 -18" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g transform="translate(836 322.0) rotate(0.12) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.600">
</path>
<path d="M27 -13H36M31.500 -13V0" stroke-width="3.400">
</path>
<path d="M31 -16L18 -17L17 0H13" stroke-width="5">
</path>
<path d="M-12 -24.500H-1" stroke-width="2.600">
</path>
<path d="M31 -17L30 -32" stroke-width="10">
</path>
<path d="M29 -32L18 -25L6 -25M31 -32L36 -44L33 -57" stroke-width="3.400">
</path>
<circle cx="27" cy="-45" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g transform="translate(1050 330.7) rotate(4.51) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.600">
</path>
<path d="M27 -13H36M31.500 -13V0" stroke-width="3.400">
</path>
<path d="M31 -16L18 -17L17 0H13" stroke-width="5">
</path>
<path d="M31 -17L20 -28" stroke-width="10">
</path>
<path d="M20 -28L10 -25H-6" stroke-width="3.400">
</path>
<circle cx="7" cy="-31" r="6.4" fill="#26292b" stroke="none">
</circle>
<path transform="translate(3 -51) scale(0.7)" d="M0 0H7L0 8.500H7" stroke-width="2.71" opacity="1">
</path>
<path transform="translate(8 -63) scale(0.9)" d="M0 0H7L0 8.500H7" stroke-width="2.11" opacity="0.7">
</path>
<path transform="translate(4 -77) scale(1.15)" d="M0 0H7L0 8.500H7" stroke-width="1.65" opacity="0.4">
</path>
</g>
`,mr=`<g transform="translate(52 276.9) rotate(-10.43) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-30 0L-24 -20M30 0L24 -20" stroke-width="3.600">
</path>
<rect x="-36" y="-62" width="72" height="44" rx="2.500" fill="#26292b" stroke="none">
</rect>
<path d="M-24 -30L-6 -50L10 -34L24 -52" stroke="#f7f7f5" stroke-width="2">
</path>
<path d="M-24 -30L10 -34" stroke="#8b9390" stroke-width="1.600" stroke-dasharray="2.500 3.500">
</path>
<circle cx="-24" cy="-30" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="-6" cy="-50" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="10" cy="-34" r="3.400" fill="#f7f7f5" stroke="#26292b" stroke-width="1">
</circle>
<circle cx="24" cy="-52" r="3.400" fill="#e2935c" stroke="#26292b" stroke-width="1">
</circle>
</g>
<g transform="translate(118 267.2) rotate(-6.19) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M-3 -31L-13 -35L-24 -42M3 -31L10 -24L4 -18" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g transform="translate(212 262.0) rotate(-0.19) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.600">
</path>
<path d="M27 -13H36M31.500 -13V0" stroke-width="3.400">
</path>
<path d="M31 -16L18 -17L17 0H13" stroke-width="5">
</path>
<path d="M-12 -24.500H-1" stroke-width="2.600">
</path>
<path d="M31 -17L30 -32" stroke-width="10">
</path>
<path d="M29 -32L18 -25L6 -25M31 -32L36 -44L33 -57" stroke-width="3.400">
</path>
<circle cx="27" cy="-45" r="6.4" fill="#26292b" stroke="none">
</circle>
</g>
<g transform="translate(310 267.0) rotate(6.06) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-17 -22H15M-14 -22V0M12 -22V0" stroke-width="3.600">
</path>
<path d="M27 -13H36M31.500 -13V0" stroke-width="3.400">
</path>
<path d="M31 -16L18 -17L17 0H13" stroke-width="5">
</path>
<path d="M31 -17L20 -28" stroke-width="10">
</path>
<path d="M20 -28L10 -25H-6" stroke-width="3.400">
</path>
<circle cx="7" cy="-31" r="6.4" fill="#26292b" stroke="none">
</circle>
<path transform="translate(3 -51) scale(0.7)" d="M0 0H7L0 8.500H7" stroke-width="2.71" opacity="1">
</path>
<path transform="translate(8 -63) scale(0.9)" d="M0 0H7L0 8.500H7" stroke-width="2.11" opacity="0.7">
</path>
<path transform="translate(4 -77) scale(1.15)" d="M0 0H7L0 8.500H7" stroke-width="1.65" opacity="0.4">
</path>
</g>
`,wr=`<g transform="translate(656 327.4) rotate(-3.56) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-12 -29H-19" stroke-width="4">
</path>
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="translate(548 336.2) rotate(-5.78) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M3 -31L12 -30L20 -26M3 -29L10 -23L18 -22" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M12 -20L34 -29" stroke="#e2935c" stroke-width="4.600">
</path>
<path d="M41.500 -36.500A6 6 0 1 0 44 -29.500" stroke="#e2935c" stroke-width="4.600" fill="none">
</path>
</g>
<g transform="translate(1009 327.7) rotate(3.67) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect x="-7" y="-7" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<path d="M16 -36L23 -40L20 -46L27 -51M17 -22L24 -23L25 -29L32 -31M-16 -20L-22 -18L-23 -12L-29 -10" stroke="#e2935c" stroke-width="2.400">
</path>
</g>
<g transform="translate(900 322.9) rotate(1.43) scale(1.75 1.75)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M3 -31L12 -35L20 -42M-3 -31L-10 -24L-4 -18" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
<g transform="translate(24 -47) rotate(28)">
<path d="M-8 -6H7L8 8H-9Z" fill="#e2935c" stroke-width="2.400">
</path>
<path d="M-8 -4C-18 -8 -16 8 -9 6" stroke-width="2.400">
</path>
<path d="M8 5L20 -5M17 -9L23 -1" stroke-width="3">
</path>
</g>
<path d="M52 -50L55 -45M49 -44L52 -39M57 -47L60 -42" stroke="#8b9390" stroke-width="1.800">
</path>
</g>
`,Mr=`<g transform="translate(118 267.2) rotate(-6.19) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-12 -29H-19" stroke-width="4">
</path>
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7M-7 -6H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
</g>
<g transform="translate(56 276.2) rotate(-10.18) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M3 -31L12 -30L20 -26M3 -29L10 -23L18 -22" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
<path d="M12 -20L34 -29" stroke="#e2935c" stroke-width="4.600">
</path>
<path d="M41.500 -36.500A6 6 0 1 0 44 -29.500" stroke="#e2935c" stroke-width="4.600" fill="none">
</path>
</g>
<g transform="translate(294 265.5) rotate(5.04) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-11.500 3V-38H11.500V3Z" fill="#26292b" stroke="none">
</path>
<rect x="-7.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-32" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-26" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-7.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="-1.5" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<rect x="4.0" y="-20" width="3.200" height="3.200" fill="#54504f" stroke="none">
</rect>
<path d="M-7 -10H7" stroke="#c3c9c6" stroke-width="1.500">
</path>
<rect x="-7" y="-7" width="3.200" height="3.200" fill="#e2935c" stroke="none">
</rect>
<path d="M16 -36L23 -40L20 -46L27 -51M17 -22L24 -23L25 -29L32 -31M-16 -20L-22 -18L-23 -12L-29 -10" stroke="#e2935c" stroke-width="2.400">
</path>
</g>
<g transform="translate(232 262.2) rotate(1.08) scale(1.00 1.00)" stroke="#26292b" stroke-linecap="round" stroke-linejoin="round" fill="none">
<path d="M-3.500 0L-2 -17M5 0L2 -17" stroke-width="5">
</path>
<path d="M0 -19V-30" stroke-width="10">
</path>
<path d="M3 -31L12 -35L20 -42M-3 -31L-10 -24L-4 -18" stroke-width="3.400">
</path>
<circle cx="0" cy="-43" r="6.4" fill="#26292b" stroke="none">
</circle>
<g transform="translate(24 -47) rotate(28)">
<path d="M-8 -6H7L8 8H-9Z" fill="#e2935c" stroke-width="2.400">
</path>
<path d="M-8 -4C-18 -8 -16 8 -9 6" stroke-width="2.400">
</path>
<path d="M8 5L20 -5M17 -9L23 -1" stroke-width="3">
</path>
</g>
<path d="M52 -50L55 -45M49 -44L52 -39M57 -47L60 -42" stroke="#8b9390" stroke-width="1.800">
</path>
</g>
`,Et={sky:"#d5d8d6",ground:"#f7f7f5"},oe={sky:"#33383b",ground:"#1f2224"},dt={home:0,research:48,publications:76,teaching:104,tools:132,about:160,lost:250},pt={home:0,lost:0,research:0,publications:1,teaching:2,tools:3,about:4},Ct=[{age:0,r:20,color:"#eecdb1"},{age:1,r:33,color:"#ebb88d"},{age:2,r:53,color:"#e29b66"},{age:3,r:88,color:"#d27a52"},{age:3.45,r:108,color:"#c4583f"},{age:3.7,r:6,color:"#fff4e6"},{age:4,r:38,color:"#fffaf2"}],je=3.45,yt=3.7,Nt=4,xr=[{r:262,color:"#e9dccd"},{r:196,color:"#eecdb1"},{r:134,color:"#e8a676"},{r:82,color:"#f8e0c6"}],br={width:1280,height:466,R:2800,cx:830,top:322},Lr={width:390,height:330,R:900,cx:215,top:262},rt=(t,e)=>{const n=e==="desk";return{...n?br:Lr,...Et,...t==="tools"&&{sky:"#dad5d0"},...t==="about"&&{sky:"#dfd8d0"},angle:dt[t],sun:n?{x:842,y:620,r:142}:{x:228,y:480,r:60},star:{...n?{x:1150,y:t==="tools"?168:138,size:1}:{x:t==="tools"?354:338,y:t==="tools"?100:92,size:.53},age:pt[t]},moon:n?{x:862,y:620,r:172}:{x:240,y:460,r:66}}},le=t=>({research:rt("research",t),publications:rt("publications",t),teaching:rt("teaching",t),tools:rt("tools",t),about:rt("about",t)}),wt={desk:{...le("desk"),home:{...Et,width:1280,height:720,R:1200,cx:760,top:445,angle:dt.home,sun:{x:842,y:392,r:142},star:{x:1118,y:190,age:pt.home,size:1},moon:{x:862,y:760,r:172}},lost:{...rt("research","desk"),...oe,angle:dt.lost,star:{x:1150,y:138,age:pt.lost,size:0},moon:{x:862,y:262,r:172}}},phone:{...le("phone"),home:{...Et,width:390,height:545,R:430,cx:214,top:412,angle:dt.home,sun:{x:228,y:378,r:60},star:{x:326,y:226,age:pt.home,size:.53},moon:{x:240,y:560,r:66}},lost:{...rt("research","phone"),...oe,angle:dt.lost,star:{x:338,y:92,age:pt.lost,size:0},moon:{x:240,y:250,r:66}}}},vr=t=>t*Math.PI/180,jt=t=>t*180/Math.PI,Ze=(t,e)=>({y:t.top+t.R-Math.sqrt(t.R**2-(e-t.cx)**2),slope:jt(Math.asin((e-t.cx)/t.R))}),Hr=(t,e)=>{const n=e.R/t.R,r=vr(t.angle-e.angle),a=n*Math.cos(r),s=n*Math.sin(r),o=t.top+t.R;return[a,s,-s,a,e.cx-a*t.cx+s*o,e.top+e.R-s*t.cx-a*o]},_r=(t,e,n)=>{const r=Math.abs((t.angle-e.angle+540)%360-180),a=n+60>=e.R?90:jt(Math.asin((n+60)/e.R));return r<a+jt(t.width*.6/t.R)},Te=(t,e)=>(e.angle-t.angle+540)%360-180,z=(t,e,n)=>t+(e-t)*n,ie=(t,e,n)=>({x:z(t.x,e.x,n),y:z(t.y,e.y,n),r:z(t.r,e.r,n)}),ce=t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)),Zt=(t,e,n)=>{const r=ce(e);return"#"+ce(t).map((a,s)=>Math.round(z(a,r[s],n)).toString(16).padStart(2,"0")).join("")},Qe=1500,he=t=>t<450?z(je,yt,(t/450)**3):z(yt,Nt,Math.min(1,(t-450)/(Qe-450))),$r=(t,e)=>e.star.age===Nt&&t.star.age<je,Tt=t=>1-(1-Math.max(0,(t.age-yt)/(Nt-yt)))**3,de=t=>{const e=Tt(t),n=Math.max(1,Ct.findIndex(o=>o.age>=t.age)),[r,a]=[Ct[n-1],Ct[n]],s=(t.age-r.age)/(a.age-r.age);return[...xr.map(o=>({r:o.r*e*t.size,color:o.color})),{r:z(r.r,a.r,s)*t.size,color:Zt(r.color,a.color,s)}]},Cr=(t,e,n,r=z(t.star.age,e.star.age,n))=>({width:e.width,height:z(t.height,e.height,n),R:t.R*(e.R/t.R)**n,cx:z(t.cx,e.cx,n),top:z(t.top,e.top,n),angle:t.angle+Te(t,e)*n,sun:ie(t.sun,e.sun,n),star:{x:z(t.star.x,e.star.x,n),y:z(t.star.y,e.star.y,n),age:r,size:z(t.star.size,e.star.size,n)},moon:ie(t.moon,e.moon,n),sky:Zt(t.sky,e.sky,n),ground:Zt(t.ground,e.ground,n)});var Pr=E("<button type=button class=year-note><!$><!/><span class=note>"),Ar=E("<button type=button class=spot><span class=note><!$><!/><!$><!/>"),Vr=E("<b>");const Sr=[{year:"1794",text:"The first Chappe line links Paris and Lille. Its arms are read from afar, through a telescope."},{year:"1845",text:"The first electric line, Paris to Rouen. Its needles still imitate Chappe’s arms. Morse code came later."},{year:"1866",text:"Paris starts sending its post through pneumatic tubes, down in the sewers. It lasts until 1984."},{year:"1973",text:"Cyclades, by Louis Pouzin. Messages travel as datagrams, and each one finds its own way."}],Rr=[{title:"Balancing the load",text:"There is rarely only one good route. How do you share the traffic between several?"},{title:"Saving energy",text:"Networks are built for the busiest hour, but they stay fully on all night. They could adapt instead."},{title:"Rerouting fast",text:"When something breaks, packets need another way out at once, before the whole network has caught up."},{title:"Computing paths",text:"Which way should the data go? Everything I work on starts with that question, in one form or another."},{title:"",text:"I also studied how to reveal hidden parts of the Internet."}],st=t=>`top: auto; bottom: calc(100% + ${t}px)`,Er={desk:{years:[[84,674,"left: 0"],[284,566,"left: 0"],[500,494,"left: 0"],[546,536,"left: 0"]],work:[[606,520,430,76,"left: 90px"],[762,370,84,82,`left: 0; ${st(8)}`],[866,366,58,100,`left: 0; ${st(8)}`],[680,396,40,62,`left: -60px; ${st(32)}`],[876,546,42,50,"left: -60px"]]},phone:{years:[[16,494,"left: 0"],[70,466,"left: -30px"],[116,446,"left: -60px"],[150,498,"left: -100px"]],work:[[172,454,146,42,"left: -100px"],[184,366,50,50,`left: -120px; ${st(8)}`],[248,362,34,60,`left: -140px; ${st(8)}`],[154,376,36,46,`left: -100px; ${st(18)}`],[243,477,28,32,"left: -140px"]]}};function jr(t){const e=Er[t.variant];return[L(X,{each:Sr,children:(n,r)=>{const[a,s,o]=e.years[r()];return(()=>{var l=R(Pr),p=l.firstChild,[i,f]=Y(p.nextSibling),w=i.nextSibling;return`${a}px`!=null?l.style.setProperty("left",`${a}px`):l.style.removeProperty("left"),`${s}px`!=null?l.style.setProperty("top",`${s}px`):l.style.removeProperty("top"),S(l,()=>n.year,i,f),S(w,()=>n.text),F(h=>ee(w,o,h)),l})()}}),L(X,{each:Rr,children:(n,r)=>{const[a,s,o,l,p]=e.work[r()];return(()=>{var i=R(Ar),f=i.firstChild,w=f.firstChild,[h,m]=Y(w.nextSibling),H=h.nextSibling,[d,c]=Y(H.nextSibling);return`${a}px`!=null?i.style.setProperty("left",`${a}px`):i.style.removeProperty("left"),`${s}px`!=null?i.style.setProperty("top",`${s}px`):i.style.removeProperty("top"),`${o}px`!=null?i.style.setProperty("width",`${o}px`):i.style.removeProperty("width"),`${l}px`!=null?i.style.setProperty("height",`${l}px`):i.style.removeProperty("height"),S(f,(()=>{var u=U(()=>!!n.title);return()=>u()&&(()=>{var y=R(Vr);return S(y,()=>n.title),y})()})(),h,m),S(f,()=>n.text,d,c),F(u=>{var y=!n.title,M=n.title||"A hidden router",g=p;return y!==u.e&&i.classList.toggle("probe",u.e=y),M!==u.t&&V(i,"aria-label",u.t=M),u.a=ee(f,g,u.a),u},{e:void 0,t:void 0,a:void 0}),i})()}})]}var Zr=E('<nav aria-label="Publications by year">'),Tr=E("<a class=block-year>"),Qr=E("<a><span class=box></span><span class=note><b></b><!$><!/>");const pe=Array.from(new Set(ke.map(t=>t.year))).sort(),Ir={desk:{width:74,height:32,gap:3,first:492,last:1171,label:22,note:270},phone:{width:36,height:19,gap:2,first:33,last:357,label:17,note:230}};function zr(t){const e=wt[t.variant].publications,n=Ir[t.variant],r=(n.last-n.first)/Math.max(1,pe.length-1),a=Math.min(n.width,r*.8);return(()=>{var s=R(Zr);return S(s,L(X,{each:pe,children:(o,l)=>{const p=n.first+l()*r,{y:i,slope:f}=Ze(e,p),w=f*Math.PI/180,h=d=>[p+Math.sin(w)*d,i-Math.cos(w)*d],[m,H]=h(-n.label);return[L(X,{get each(){return ke.filter(d=>d.year===o)},children:(d,c)=>{const[u,y]=h(n.height/2+1+c()*(n.height+n.gap)),M=Math.min(Math.max(u-n.note/2,10),e.width-n.note-10)-(u-a/2);return(()=>{var g=R(Qr),v=g.firstChild,_=v.nextSibling,A=_.firstChild,Q=A.nextSibling,[P,j]=Y(Q.nextSibling);return S(A,()=>d.title),S(_,()=>d.venue,P,j),F($=>{var N=`block type-${d.type.id}`,J=!Ie(d),x=`/publications#${d.id}`,b=`${d.title}, ${d.type.label.toLowerCase()}, ${o}`,C=`${(u-a/2).toFixed(1)}px`,T=`${(y-n.height/2).toFixed(1)}px`,D=`${a.toFixed(1)}px`,O=`${n.height}px`,K=`rotate(${f.toFixed(2)}deg)`,W=`${M.toFixed(0)}px`,B=`${n.note}px`;return N!==$.e&&gt(g,$.e=N),J!==$.t&&g.classList.toggle("dimmed",$.t=J),x!==$.a&&V(g,"href",$.a=x),b!==$.o&&V(g,"aria-label",$.o=b),C!==$.i&&(($.i=C)!=null?g.style.setProperty("left",C):g.style.removeProperty("left")),T!==$.n&&(($.n=T)!=null?g.style.setProperty("top",T):g.style.removeProperty("top")),D!==$.s&&(($.s=D)!=null?g.style.setProperty("width",D):g.style.removeProperty("width")),O!==$.h&&(($.h=O)!=null?g.style.setProperty("height",O):g.style.removeProperty("height")),K!==$.r&&(($.r=K)!=null?v.style.setProperty("transform",K):v.style.removeProperty("transform")),W!==$.d&&(($.d=W)!=null?_.style.setProperty("left",W):_.style.removeProperty("left")),B!==$.l&&(($.l=B)!=null?_.style.setProperty("width",B):_.style.removeProperty("width")),$},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0}),g})()}}),(()=>{var d=R(Tr);return V(d,"href",`/publications#y${o}`),S(d,o),F(c=>{var u=`${m.toFixed(1)}px`,y=`${H.toFixed(1)}px`;return u!==c.e&&((c.e=u)!=null?d.style.setProperty("left",u):d.style.removeProperty("left")),y!==c.t&&((c.t=y)!=null?d.style.setProperty("top",y):d.style.removeProperty("top")),c},{e:void 0,t:void 0}),d})()]}})),s})()}var Nr=E('<nav aria-label="On this page">'),Or=E("<a class=signpost>");const Fr={research:{desk:[{text:"Projects",href:"/research#projects",x:544},{text:"Supervised students",href:"/research#students",x:712},{text:"Presentations",href:"/research#presentations",x:900},{text:"Awards",href:"/research#awards",x:1075}],phone:[{text:"Projects",href:"/research#projects",x:60},{text:"Students",href:"/research#students",x:150},{text:"Presentations",href:"/research#presentations",x:244},{text:"Awards",href:"/research#awards",x:342}]},teaching:{desk:[{text:"Courses and materials",href:"/teaching#courses",x:612},{text:"TER subjects",href:"/teaching#ter",x:846},{text:"Past courses",href:"/teaching#past",x:1054}],phone:[{text:"Courses",href:"/teaching#courses",x:80},{text:"TER subjects",href:"/teaching#ter",x:210},{text:"Past courses",href:"/teaching#past",x:318}]},tools:{desk:[{text:"Some useful",href:"/tools#useful",x:604},{text:"Some less useful",href:"/tools#less-useful",x:962}],phone:[{text:"Some useful",href:"/tools#useful",x:86},{text:"Some less useful",href:"/tools#less-useful",x:270}]},lost:{desk:[{text:"Back to the home page",href:"/",x:862}],phone:[{text:"Back to the home page",href:"/",x:240}]}};function Dr(t){const e=Fr[t.page]?.[t.variant]??[],n=(t.variant==="desk"?44:28)+(t.page==="lost"?14:0);return(()=>{var r=R(Nr);return S(r,L(X,{each:e,children:a=>(()=>{var s=R(Or);return S(s,()=>a.text),F(o=>{var l=a.href,p=`${a.x}px`,i=`${(Ze(wt[t.variant][t.page],a.x).y+n).toFixed(0)}px`;return l!==o.e&&V(s,"href",o.e=l),p!==o.t&&((o.t=p)!=null?s.style.setProperty("left",p):s.style.removeProperty("left")),i!==o.a&&((o.a=i)!=null?s.style.setProperty("top",i):s.style.removeProperty("top")),o},{e:void 0,t:void 0,a:void 0}),s})()})),r})()}const Wr="A small planet at sunset, crossed by the history of networks. A Chappe tower signals with its arms. At the foot of the first telegraph pole, someone in a small station reads them through a telescope. The message then follows telegraph wires in Morse code, goes through a pneumatic tube into an early computer, and crosses a network of routers linked by buried cables to reach an antenna that points at a second, distant sun. One router is on fire and another is asleep, so the packets share the other routes. One more router is hidden deep underground. A small person sits on the sleeping one and toasts a marshmallow over the flames.";var Ur=E('<div><svg class=stage height=10 aria-hidden=true><circle fill=#e2935c></circle><g><!$><!/><g><circle class=wave></circle><circle class="wave late"></circle></g></g><circle fill=#eecdb2></circle><!$><!/><circle></circle><rect height=20000>'),Br=E("<div><div class=stage>"),qr=E("<svg><circle></svg>",!1,!0,!1),Kr=E("<svg><g></svg>",!1,!0,!1),Gr=E("<div><svg></svg><!$><!/>");const Pt=Object.keys(wt.desk),Jr=Object.assign({"./scenes/about.desk.front.svg":sr,"./scenes/about.phone.front.svg":or,"./scenes/home.desk.back.svg":lr,"./scenes/home.desk.front.svg":ir,"./scenes/home.phone.back.svg":cr,"./scenes/home.phone.front.svg":hr,"./scenes/lost.desk.front.svg":dr,"./scenes/lost.phone.front.svg":pr,"./scenes/research.desk.back.svg":fr,"./scenes/research.desk.front.svg":ur,"./scenes/research.phone.back.svg":gr,"./scenes/research.phone.front.svg":kr,"./scenes/teaching.desk.front.svg":yr,"./scenes/teaching.phone.front.svg":mr,"./scenes/tools.desk.front.svg":wr,"./scenes/tools.phone.front.svg":Mr}),At=(t,e,n)=>Jr[`./scenes/${t}.${e}.${n}.svg`]??"",Xr=t=>t.page==="home"?L(jr,{get variant(){return t.variant}}):t.page==="publications"?L(zr,{get variant(){return t.variant}}):L(Dr,{get page(){return t.page},get variant(){return t.variant}}),fe=t=>{const e=wt[t.variant];let n,r,a,s,o,l;const p=[],i={},f=new Map,w=c=>f.get(c)??f.set(c,{}).get(c),h=e[t.page];let m=h;const H=(c,u,y=1,M)=>{m=c,n.style.background=c.sky,a.setAttribute("cx",String(c.cx)),a.setAttribute("cy",String(c.top+c.R)),a.setAttribute("r",String(c.R)),a.style.fill=s.style.fill=c.ground,s.setAttribute("x",String(c.cx-c.R)),s.setAttribute("y",String(c.top+c.R)),s.setAttribute("width",String(c.R*2));for(const v of["sun","moon"]){const{x:_,y:A,r:Q}=c[v];i[v].setAttribute("cx",String(_)),i[v].setAttribute("cy",String(A)),i[v].setAttribute("r",String(Math.max(0,Q)))}o.setAttribute("transform",`translate(${c.star.x} ${c.star.y})`),de(c.star).forEach((v,_)=>{p[_].setAttribute("r",String(v.r)),p[_].style.fill=v.color}),l.style.display=u&&Tt(c.star)?"":"none";const g=n.clientWidth/2/d();for(const v of Pt){const{back:_,front:A}=w(v),Q=u?v===u:_r(e[v],c,g),P=`matrix(${Hr(e[v],c).join(",")})`;_&&(_.style.display=Q?"":"none",_.setAttribute("transform",P),_.style.opacity=v===M?"":String(y)),A&&(A.style.display=Q?"":"none",A.style.transform=u?"":P,A.style.opacity=u||v===M?"":String(y))}},d=()=>Number(getComputedStyle(document.documentElement).getPropertyValue("--s"))||1;return be(()=>{let c=0,u=0;const y=document.documentElement,M=g=>{cancelAnimationFrame(c),H(e[g],g),r.classList.remove("turning")};Ke(mt(()=>[t.page,t.ready],([g],v)=>{if(!v||v[0]===g)return M(g);cancelAnimationFrame(c),clearTimeout(u);const _=m,A=e[g];if(matchMedia("(prefers-reduced-motion: reduce)").matches||t.hash!==""||n.clientWidth===0)return M(g);const P=Math.min(1700,900+6*Math.abs(Te(_,A)));y.style.setProperty("--turn",`${P}ms`),y.classList.add("turning"),u=window.setTimeout(()=>y.classList.remove("turning"),P+400),r.classList.add("turning");const j=$r(_,A),$=P+(j?Qe:0),N=performance.now(),J=x=>{const b=Math.max(0,x-N);if(b>=$)return M(g);const C=Math.min(1,b/P),T=C<.5?4*C**3:1-(-2*C+2)**3/2,D=j?C<1?_.star.age+(he(0)-_.star.age)*T:he(b-P):void 0;H(Cr(_,A,T,D),void 0,Math.min(1,(1-C)*5),g),c=requestAnimationFrame(J)};H(_,void 0,1,g),c=requestAnimationFrame(J)})),Qt(()=>{cancelAnimationFrame(c),clearTimeout(u)})}),[(()=>{var c=R(Ur),u=c.firstChild,y=u.firstChild,M=y.nextSibling,g=M.firstChild,[v,_]=Y(g.nextSibling),A=v.nextSibling,Q=A.firstChild,P=Q.nextSibling,j=M.nextSibling,$=j.nextSibling,[N,J]=Y($.nextSibling),x=N.nextSibling,b=x.nextSibling,C=n;typeof C=="function"?q(C,c):n=c;var T=i.sun;typeof T=="function"?q(T,y):i.sun=y;var D=o;typeof D=="function"?q(D,M):o=M,S(M,L(X,{get each(){return de(h.star)},children:(k,G)=>(()=>{var Z=R(qr);return q(I=>p[G()]=I,Z),F(I=>{var tt=k.r,at=k.color;return tt!==I.e&&V(Z,"r",I.e=tt),at!==I.t&&((I.t=at)!=null?Z.style.setProperty("fill",at):Z.style.removeProperty("fill")),I},{e:void 0,t:void 0}),Z})()}),v,_);var O=l;typeof O=="function"?q(O,A):l=A;var K=i.moon;typeof K=="function"?q(K,j):i.moon=j,S(u,L(X,{each:Pt,children:k=>L(ut,{get when(){return At(k,t.variant,"back")&&(k===t.page||t.ready)},get children(){var G=R(Kr);return q(Z=>w(k).back=Z,G),F(Z=>{var I=k===t.page?"":"none",tt=At(k,t.variant,"back");return I!==Z.e&&((Z.e=I)!=null?G.style.setProperty("display",I):G.style.removeProperty("display")),tt!==Z.t&&qe(G,"innerHTML",Z.t=tt),Z},{e:void 0,t:void 0}),G}})}),N,J);var W=a;typeof W=="function"?q(W,x):a=x;var B=s;return typeof B=="function"?q(B,b):s=b,F(k=>{var G=`planet ${t.variant}`,Z=h.sky,I=h.width,tt=h.sun.x,at=h.sun.y,Ot=h.sun.r,Ft=`translate(${h.star.x} ${h.star.y})`,Mt=Tt(h.star)?"":"none",Dt=h.width*.2,Wt=h.width*.2,Ut=h.moon.x,Bt=h.moon.y,qt=h.moon.r,Kt=h.cx,Gt=h.top+h.R,Jt=h.R,xt=h.ground,Xt=h.cx-h.R,Yt=h.top+h.R,te=h.R*2,bt=h.ground;return G!==k.e&&gt(c,k.e=G),Z!==k.t&&((k.t=Z)!=null?c.style.setProperty("background",Z):c.style.removeProperty("background")),I!==k.a&&V(u,"width",k.a=I),tt!==k.o&&V(y,"cx",k.o=tt),at!==k.i&&V(y,"cy",k.i=at),Ot!==k.n&&V(y,"r",k.n=Ot),Ft!==k.s&&V(M,"transform",k.s=Ft),Mt!==k.h&&((k.h=Mt)!=null?A.style.setProperty("display",Mt):A.style.removeProperty("display")),Dt!==k.r&&V(Q,"r",k.r=Dt),Wt!==k.d&&V(P,"r",k.d=Wt),Ut!==k.l&&V(j,"cx",k.l=Ut),Bt!==k.u&&V(j,"cy",k.u=Bt),qt!==k.c&&V(j,"r",k.c=qt),Kt!==k.w&&V(x,"cx",k.w=Kt),Gt!==k.m&&V(x,"cy",k.m=Gt),Jt!==k.f&&V(x,"r",k.f=Jt),xt!==k.y&&((k.y=xt)!=null?x.style.setProperty("fill",xt):x.style.removeProperty("fill")),Xt!==k.g&&V(b,"x",k.g=Xt),Yt!==k.p&&V(b,"y",k.p=Yt),te!==k.b&&V(b,"width",k.b=te),bt!==k.T&&((k.T=bt)!=null?b.style.setProperty("fill",bt):b.style.removeProperty("fill")),k},{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0,r:void 0,d:void 0,l:void 0,u:void 0,c:void 0,w:void 0,m:void 0,f:void 0,y:void 0,g:void 0,p:void 0,b:void 0,T:void 0}),c})(),(()=>{var c=R(Br),u=c.firstChild,y=r;return typeof y=="function"?q(y,c):r=c,S(u,L(X,{each:Pt,children:M=>L(ut,{get when(){return M===t.page||t.ready},get children(){var g=R(Gr),v=g.firstChild,_=v.nextSibling,[A,Q]=Y(_.nextSibling);return q(P=>w(M).front=P,g),gt(g,`scene scene-${M}`),it(v,ct({get viewBox(){return`0 0 ${e[M].width} ${e[M].height}`}},M==="home"?{role:"img","aria-label":Wr}:{"aria-hidden":"true"},{get innerHTML(){return At(M,t.variant,"front")}}),!0,!1),S(g,L(Xr,{page:M,get variant(){return t.variant}}),A,Q),F(P=>{var j=`${e[M].width}px`,$=`${e[M].height}px`,N=M===t.page?"":"none";return j!==P.e&&((P.e=j)!=null?g.style.setProperty("width",j):g.style.removeProperty("width")),$!==P.t&&((P.t=$)!=null?g.style.setProperty("height",$):g.style.removeProperty("height")),N!==P.a&&((P.a=N)!=null?g.style.setProperty("display",N):g.style.removeProperty("display")),P},{e:void 0,t:void 0,a:void 0}),ht(),g}})})),F(M=>{var g=`planet front ${t.variant}`,v=`${h.width}px`;return g!==M.e&&gt(c,M.e=g),v!==M.t&&((M.t=v)!=null?u.style.setProperty("width",v):u.style.removeProperty("width")),M},{e:void 0,t:void 0}),c})()]};function Yr(t){const[e,n]=ot(!1);return be(()=>n(!0)),[L(fe,{get page(){return t.page},get hash(){return t.hash},variant:"desk",get ready(){return e()}}),L(fe,{get page(){return t.page},get hash(){return t.hash},variant:"phone",get ready(){return e()}})]}var ta=E('<a class=menu-home href=/><span>Jean-Romain Luttringer</span><svg viewBox="0 0 24 24"aria-hidden=true><path d="M3 12 12 4l9 8M5.5 10v10.5h13V10"fill=none stroke=currentColor stroke-width=2.2 stroke-linecap=round stroke-linejoin=round></path><path d="M10 14.5h4v6h-4z"fill=var(--color-sun)>'),ea=E("<div class=site><header class=menu><!$><!/><nav class=menu-links aria-label=Pages></nav></header><!$><!/><main>"),na=E("<a>");const ue=[{href:"/research",text:"Research",page:"research"},{href:"/publications",text:"Publications",page:"publications"},{href:"/teaching",text:"Teaching",page:"teaching"},{href:"/tools",text:"Tools",page:"tools"},{href:"/about",text:"About",page:"about"}];function ra(t){const e=Ln(),n=()=>{const r=e.pathname.replace(/\/+$/,"")||"/";return r==="/"?"home":ue.find(a=>a.href===r)?.page??"lost"};return(()=>{var r=R(ea),a=r.firstChild,s=a.firstChild,[o,l]=Y(s.nextSibling),p=o.nextSibling,i=a.nextSibling,[f,w]=Y(i.nextSibling),h=f.nextSibling;return S(a,L(ut,{get when(){return n()!=="home"},get children(){return R(ta)}}),o,l),S(p,L(X,{each:ue,children:m=>(()=>{var H=R(na);return S(H,()=>m.text),F(d=>{var c=m.href,u=n()===m.page?"page":void 0;return c!==d.e&&V(H,"href",d.e=c),u!==d.t&&V(H,"aria-current",d.t=u),d},{e:void 0,t:void 0}),H})()})),S(r,L(Yr,{get page(){return n()},get hash(){return e.hash}}),f,w),S(h,L(Ge,{get children(){return t.children}})),F(m=>{var H=n()==="lost",d=n()==="about";return H!==m.e&&r.classList.toggle("night",m.e=H),d!==m.t&&r.classList.toggle("supernova",m.t=d),m},{e:void 0,t:void 0}),r})()}function aa(){return L(Je,{get children(){return[L(Xe,{children:"Jean-Romain Luttringer"}),L(In,{root:ra,get children(){return L(ar,{})}})]}})}const sa=t=>null;var oa=E("<span style=font-size:1.5em;text-align:center;position:fixed;left:0px;bottom:55%;width:100%;>");const la=t=>{const e="Error | Uncaught Client Exception";return L(Ye,{fallback:n=>(console.error(n),[(()=>{var r=R(oa);return S(r,e),r})(),L(sa,{code:500})]),get children(){return t.children}})};function ia(t,e){return tn(t,e)}function ge(t){return t.children}function ca(){return L(ge,{get children(){return L(ge,{get children(){return L(la,{get children(){return L(aa,{})}})}})}})}const{pathname:Vt,search:ha,hash:da}=window.location;Vt!=="/"&&Vt.endsWith("/")?window.location.replace(Vt.replace(/\/+$/,"")+ha+da):ia(()=>L(ca,{}),document.getElementById("app"));const xa=void 0;export{xa as default};
