import{i as o,n as c,k as t,b as l,t as h,T as J,F as m,S as E,p as u,q as p}from"./index-DeenVQ-l.js";import{j as q}from"./js-yaml-mbYHt68G.js";const H=`tools:
  - title: "Graphic Subnetting Tool"
    category: "Teaching Tools"
    focus:
      - "IP Addressing"
      - "Subnetting"
    description: "Help students visualize IP address space and check whether their scheme is correct."
    image: "/images/GST-pic.webp"
    alt: "Graphic Subnetting Tool screenshot"
    primaryAction:
      label: "Use Tool"
      href: "https://jro.pages.unistra.fr/gst/"
    secondaryActions:
      - label: "Documentation"
        href: "https://git.unistra.fr/jr.luttringer/gst"

  - title: "Net Playground"
    category: "Teaching Tools"
    focus:
      - "Layer 2"
      - "Layer 3"
    description: "Visual configurable network simulation to illustrate Layer 2 and Layer 3 concepts (encapsulation, spanning tree, learning switches...)."
    image: "/images/L2P-picture.webp"
    alt: "L2P screenshot"
    primaryAction:
      label: "Use Tool"
      href: "https://jro.pages.unistra.fr/stpviz/"
    secondaryActions: []

  - title: "The Signal Frontier"
    category: "Interactive Visualizations"
    focus:
      - "LEO/GEO"
      - "Latency"
    description: "A linear-scale solar system and beyond, showing LEO/GEO orbits and deep-space communication latency."
    image: "/images/TSF-picture.webp"
    alt: "The Signal Frontier screenshot"
    primaryAction:
      label: "Use Tool"
      href: "https://jro.pages.unistra.fr/thesignalfrontier/"
    secondaryActions: []

  - title: "Yet Another Realistic Graph Generator"
    category: "Research Software"
    focus:
      - "Topology"
      - "Geographical Data"
    description: "Network topology generator based on geographical data."
    image: "/images/YARGG-pic.webp"
    alt: "Yet Another Realistic Graph Generator screenshot"
    primaryAction:
      label: "Code"
      href: "https://github.com/JroLuttringer/YARGG"
    secondaryActions:
      - label: "Explanation"
        href: "https://arxiv.org/abs/2110.09320"
      - label: "Examples"
        href: "https://zenodo.org/records/5535430#.ZAEBfi8w04g"
  
  - title: "Bienvenue en Fransse"
    category: "Experimental / Random"
    description: "Prepare for the French civil exam when applying for citizenship or a visa."
    image: "/images/BEF.webp"
    primaryAction:
      label: "Check it out"
      href: "https://jro.pages.unistra.fr/bienvenuenfransse/"

  - title: "Should I Grab the Coin?"
    category: "Experimental / Random"
    description: "Check whether grabbing a coin on the ground is worth your time."
    image: "/images/SIGTC.webp"
    primaryAction:
      label: "Check it out"
      href: "https://jro.pages.unistra.fr/shouldigrabthecoin/"  `,M=q.load(H)?.tools??[],Z=M.map(e=>({title:e.title??e.name??"Untitled Tool",category:e.category??"Experimental / Random",focus:Array.isArray(e.focus)?e.focus:[],description:e.description??"",image:e.image??"",alt:e.alt??`${e.title??e.name??"Tool"} screenshot`,primaryAction:e.primaryAction,secondaryActions:Array.isArray(e.secondaryActions)?e.secondaryActions:[]}));var K=h("<div><!$><!/><header class=page-heading><h1>Tools</h1><p class=page-summary>Small, practical pieces of software for teaching, experimentation, and network research.</p></header><!$><!/>"),Q=h("<section class=section><h2></h2><div>"),W=h("<p class=row-detail>"),C=h('<a target=_blank rel="noopener noreferrer">'),X=h('<article class="row tool-entry"><div class=tool-image><img loading=lazy></div><div class=row-main><h3></h3><p></p><!$><!/><div class=links><!$><!/><!$><!/>',!0,!1,!1);const k=["Teaching Tools","Interactive Visualizations","Research Software","Experimental / Random"];function re(){const e=Z.reduce((r,g)=>{const a=g.category||"Experimental / Random";return r[a]||(r[a]=[]),r[a].push(g),r},{}),R=[...k.filter(r=>e[r]?.length),...Object.keys(e).filter(r=>!k.includes(r))];return(()=>{var r=o(K),g=r.firstChild,[a,L]=c(g.nextSibling),j=a.nextSibling,F=j.nextSibling,[z,I]=c(F.nextSibling);return t(r,l(J,{children:"Tools - Jean-Romain Luttringer"}),a,L),t(r,l(m,{each:R,children:f=>(()=>{var y=o(Q),b=y.firstChild,O=b.nextSibling;return t(b,f),t(O,l(m,{get each(){return e[f]??[]},children:i=>(()=>{var $=o(X),_=$.firstChild,A=_.firstChild,v=_.nextSibling,S=v.firstChild,w=S.nextSibling,P=w.nextSibling,[x,Y]=c(P.nextSibling),d=x.nextSibling,B=d.firstChild,[T,N]=c(B.nextSibling),U=T.nextSibling,[V,D]=c(U.nextSibling);return t(S,()=>i.title),t(w,()=>i.description),t(v,l(E,{get when(){return i.focus?.length>0},get children(){var n=o(W);return t(n,()=>i.focus.join(", ")),n}}),x,Y),t(d,l(E,{get when(){return i.primaryAction?.href&&i.primaryAction?.label},get children(){var n=o(C);return t(n,()=>i.primaryAction.label),u(()=>p(n,"href",i.primaryAction.href)),n}}),T,N),t(d,l(m,{get each(){return i.secondaryActions??[]},children:n=>(()=>{var s=o(C);return t(s,()=>n.label),u(()=>p(s,"href",n.href)),s})()}),V,D),u(n=>{var s=i.image,G=i.alt;return s!==n.e&&p(A,"src",n.e=s),G!==n.t&&p(A,"alt",n.t=G),n},{e:void 0,t:void 0}),$})()})),y})()}),z,I),r})()}export{re as default};
