import{i as l,z as o,k as t,b as c,t as g,T as M,F as f,S as k,p as y,v as d}from"./index-Bt17R3W-.js";import{j as Z}from"./js-yaml-mbYHt68G.js";const q=`tools:\r
  - title: "Graphic Subnetting Tool"\r
    category: "Teaching Tools"\r
    focus:\r
      - "IP Addressing"\r
      - "Subnetting"\r
    description: "Help students visualize IP address space and check whether their scheme is correct."\r
    image: "/images/GST-pic.webp"\r
    alt: "Graphic Subnetting Tool screenshot"\r
    primaryAction:\r
      label: "Use Tool"\r
      href: "https://jro.pages.unistra.fr/gst/"\r
    secondaryActions:\r
      - label: "Documentation"\r
        href: "https://git.unistra.fr/jr.luttringer/gst"\r
\r
  - title: "Net Playground"\r
    category: "Teaching Tools"\r
    focus:\r
      - "Layer 2"\r
      - "Layer 3"\r
    description: "Visual configurable network simulation to illustrate Layer 2 and Layer 3 concepts (encapsulation, spanning tree, learning switches...)."\r
    image: "/images/L2P-picture.webp"\r
    alt: "L2P screenshot"\r
    primaryAction:\r
      label: "Use Tool"\r
      href: "https://jro.pages.unistra.fr/stpviz/"\r
    secondaryActions: []\r
\r
  - title: "The Signal Frontier"\r
    category: "Interactive Visualizations"\r
    focus:\r
      - "LEO/GEO"\r
      - "Latency"\r
    description: "A linear-scale solar system and beyond, showing LEO/GEO orbits and deep-space communication latency."\r
    image: "/images/TSF-picture.webp"\r
    alt: "The Signal Frontier screenshot"\r
    primaryAction:\r
      label: "Use Tool"\r
      href: "https://jro.pages.unistra.fr/thesignalfrontier/"\r
    secondaryActions: []\r
\r
  - title: "Yet Another Realistic Graph Generator"\r
    category: "Research Software"\r
    focus:\r
      - "Topology"\r
      - "Geographical Data"\r
    description: "Network topology generator based on geographical data."\r
    image: "/images/YARGG-pic.webp"\r
    alt: "Yet Another Realistic Graph Generator screenshot"\r
    primaryAction:\r
      label: "Code"\r
      href: "https://github.com/JroLuttringer/YARGG"\r
    secondaryActions:\r
      - label: "Explanation"\r
        href: "https://arxiv.org/abs/2110.09320"\r
      - label: "Examples"\r
        href: "https://zenodo.org/records/5535430#.ZAEBfi8w04g"\r
  \r
  - title: "Bienvenue en Fransse"\r
    category: "Experimental / Random"\r
    description: "Prepare for the French civil exam when applying for citizenship or a visa."\r
    image: "/images/BEF.webp"\r
    primaryAction:\r
      label: "Check it out"\r
      href: "https://jro.pages.unistra.fr/bienvenuenfransse/"\r
\r
  - title: "Should I Grab the Coin?"\r
    category: "Experimental / Random"\r
    description: "Check whether grabbing a coin on the ground is worth your time."\r
    image: "/images/SIGTC.webp"\r
    primaryAction:\r
      label: "Check it out"\r
      href: "https://jro.pages.unistra.fr/shouldigrabthecoin/"  `,K=Z.load(q)?.tools??[],Q=K.map(e=>({title:e.title??e.name??"Untitled Tool",category:e.category??"Experimental / Random",focus:Array.isArray(e.focus)?e.focus:[],description:e.description??"",image:e.image??"",alt:e.alt??`${e.title??e.name??"Tool"} screenshot`,primaryAction:e.primaryAction,secondaryActions:Array.isArray(e.secondaryActions)?e.secondaryActions:[]}));var W=g('<div class="container page-shell page-enter"><!$><!/><header class="page-heading fade-in"><p class=page-kicker>Software</p><h1>Tools</h1><p class=page-summary>Small, practical pieces of software for teaching, experimentation, and network research.</p></header><!$><!/>'),X=g('<section class="tool-category-section stagger-in"><header class=tool-category-header><h2></h2></header><div class=tools-list>'),ee=g("<p class=tool-focus><span>Focus</span><!$><!/>"),re=g('<a class="tool-link tool-link-primary"target=_blank rel="noopener noreferrer">'),ne=g("<article class=tool-entry><div class=tool-image><img loading=lazy></div><div class=tool-entry-main><h3></h3><p></p><!$><!/></div><div class=tool-actions><!$><!/><!$><!/>",!0,!1,!1),te=g('<a class="tool-link tool-link-secondary"target=_blank rel="noopener noreferrer">');const C=["Teaching Tools","Interactive Visualizations","Research Software","Experimental / Random"];function se(){const e=Q.reduce((n,h)=>{const s=h.category||"Experimental / Random";return n[s]||(n[s]=[]),n[s].push(h),n},{}),G=[...C.filter(n=>e[n]?.length),...Object.keys(e).filter(n=>!C.includes(n))];return(()=>{var n=l(W),h=n.firstChild,[s,E]=o(h.nextSibling),R=s.nextSibling,L=R.nextSibling,[j,F]=o(L.nextSibling);return t(n,c(M,{children:"Tools - Jean-Romain Luttringer"}),s,E),t(n,c(f,{each:G,children:b=>(()=>{var $=l(X),_=$.firstChild,z=_.firstChild,I=_.nextSibling;return t(z,b),t(I,c(f,{get each(){return e[b]??[]},children:i=>(()=>{var A=l(ne),S=A.firstChild,v=S.firstChild,m=S.nextSibling,x=m.firstChild,w=x.nextSibling,O=w.nextSibling,[P,Y]=o(O.nextSibling),u=m.nextSibling,B=u.firstChild,[T,N]=o(B.nextSibling),U=T.nextSibling,[V,D]=o(U.nextSibling);return t(x,()=>i.title),t(w,()=>i.description),t(m,c(k,{get when(){return i.focus?.length>0},get children(){var r=l(ee),a=r.firstChild,p=a.nextSibling,[J,H]=o(p.nextSibling);return t(r,()=>i.focus.join(" · "),J,H),r}}),P,Y),t(u,c(k,{get when(){return i.primaryAction?.href&&i.primaryAction?.label},get children(){var r=l(re);return t(r,()=>i.primaryAction.label),y(()=>d(r,"href",i.primaryAction.href)),r}}),T,N),t(u,c(f,{get each(){return i.secondaryActions??[]},children:r=>(()=>{var a=l(te);return t(a,()=>r.label),y(()=>d(a,"href",r.href)),a})()}),V,D),y(r=>{var a=i.image,p=i.alt;return a!==r.e&&d(v,"src",r.e=a),p!==r.t&&d(v,"alt",r.t=p),r},{e:void 0,t:void 0}),A})()})),$})()}),j,F),n})()}export{se as default};
