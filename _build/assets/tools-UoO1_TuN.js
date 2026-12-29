import{j as n,q as g,t as A,z as a,F as d,d as S,D as m}from"./index-DRMdPEcN.js";import{S as f,P as T,a as G}from"./Page-DU7HXtg_.js";import{j as x}from"./js-yaml-mbYHt68G.js";/* empty css              */const j=`# In the order of the page. "useful: false" puts a tool in "Some less useful".
tools:
  - title: Net Playground
    description: Visual configurable network simulation to illustrate Layer 2 and Layer 3 concepts (encapsulation, spanning tree, learning switches...).
    image: /images/L2P-picture.webp
    primaryAction:
      label: Try it
      href: https://jro.pages.unistra.fr/stpviz/

  - title: Graphic Subnetting Tool
    description: Help students visualize IP address space and check whether their scheme is correct.
    image: /images/GST-pic.webp
    primaryAction:
      label: Try it
      href: https://jro.pages.unistra.fr/gst/
    secondaryActions:
    - label: Documentation
      href: https://git.unistra.fr/jr.luttringer/gst

  - title: The Signal Frontier
    description: A linear-scale solar system and beyond, showing LEO/GEO orbits and deep-space communication latency.
    image: /images/TSF-picture.webp
    primaryAction:
      label: Try it
      href: https://jro.pages.unistra.fr/thesignalfrontier/

  - title: YARGG
    description: Yet Another Realistic Graph Generator. Network topology generator based on geographical data.
    image: /images/YARGG-pic.webp
    primaryAction:
      label: Code
      href: https://github.com/JroLuttringer/YARGG
    secondaryActions:
    - label: Explanation
      href: https://arxiv.org/abs/2110.09320
    - label: Examples
      href: https://zenodo.org/records/5535430#.ZAEBfi8w04g

  - title: Should I Grab the Coin?
    useful: false
    description: Check whether grabbing a coin on the ground is worth your time.
    image: /images/SIGTC.webp
    primaryAction:
      label: Try it
      href: https://jro.pages.unistra.fr/shouldigrabthecoin/

  - title: Bienvenue en Fransse
    useful: false
    description: Prepare for the French civil exam when applying for citizenship or a visa.
    image: /images/BEF.webp
    primaryAction:
      label: Try it
      href: https://jro.pages.unistra.fr/bienvenuenfransse/
`,E=x.load(j)?.tools??[],b=E.map(e=>({title:e.title??e.name??"Untitled Tool",useful:e.useful??!0,description:e.description??"",image:e.image??"",alt:e.alt??`${e.title??e.name??"Tool"} screenshot`,primaryAction:e.primaryAction,secondaryActions:Array.isArray(e.secondaryActions)?e.secondaryActions:[]}));var _=A("<div class=tools>"),$=A('<article><a target=_blank rel="noopener noreferrer"tabindex=-1 aria-hidden=true><img alt loading=lazy></a><h3></h3><p></p><p class=links>',!0,!1,!1);const y=e=>(()=>{var l=g(_);return a(l,n(d,{get each(){return e.tools},children:r=>{const o=[r.primaryAction,...r.secondaryActions].filter(i=>!!i);return(()=>{var i=g($),s=i.firstChild,w=s.firstChild,c=s.nextSibling,p=c.nextSibling,v=p.nextSibling;return a(c,()=>r.title),a(p,()=>r.description),a(v,n(d,{each:o,children:t=>n(G,{get href(){return t.href},get children(){return t.label}})})),S(t=>{var u=o[0].href,h=r.image;return u!==t.e&&m(s,"href",t.e=u),h!==t.t&&m(w,"src",t.t=h),t},{e:void 0,t:void 0}),i})()}})),l})();function z(){return n(T,{name:"tools",title:"Tools",summary:"Small tools, often because a drawing explains things better than I do.",get children(){return[n(f,{id:"useful",title:"Some useful",get children(){return n(y,{get tools(){return b.filter(e=>e.useful)}})}}),n(f,{id:"less-useful",title:"Some less useful",get children(){return n(y,{get tools(){return b.filter(e=>!e.useful)}})}})]}})}export{z as default};
