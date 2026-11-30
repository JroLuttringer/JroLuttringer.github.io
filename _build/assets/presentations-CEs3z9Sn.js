import{i as u,z as $,k as e,b as r,t as x,T as M,p as Y,v as N}from"./index-Bt17R3W-.js";import{j as y}from"./js-yaml-mbYHt68G.js";import{A as b}from"./components-9pXDkLPF.js";const A=`scientific:\r
  - title: "Tackling Complex Traffic-Engineering Problems in Wired Networks: An experimental and serendipitous approach"\r
    date: "2024-01-31" # YYYY-MM-DD\r
    venue: "GDR RSD"\r
    description: "Discovering a new DCLC algorithm for SR while trying to evaluate our own"\r
    slides: "https://seafile.unistra.fr/f/a60d4c0153f54f4d9301/"\r
\r
misc:\r
  - title: "Retour d’expérience sur les auditions en tant que jeune Maître de Conférences"\r
    date: "2024-04-17"\r
    venue: "Séminaire mentoring - GDR RSD"\r
    description: "Comment préparer son audition pour le concours Maître de Conférences"\r
    slides: "https://seafile.unistra.fr/f/e43c5bbafa814743b047/"\r
 \r
`,S=y.load(A),E=a=>new Date(a).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});var L=x('<article class=presentation-row><div class=presentation-meta-col><p class=date></p><p class=venue></p></div><div class=presentation-main><h3></h3><p class=description></p><div class=presentation-links><a class="button button-presentation"target=_blank rel="noopener noreferrer">View Slides'),F=x('<div class="container page-shell page-enter"><!$><!/><header class="page-heading fade-in"><p class=page-kicker>Talks</p><h1>Presentations</h1></header><div class=disclaimer><p><strong>Note:</strong> This page contains standalone presentations. For slides related to scientific papers, please visit the <!$><!/> section. For project presentation slides, please visit the <!$><!/> section.</p></div><section class=presentation-section><h2 class=section-title>Scientific Presentations</h2><div class="presentations-list stagger-in"></div></section><section class=presentation-section><h2 class=section-title>Miscellaneous Presentations</h2><div class="presentations-list stagger-in">');function z(){const a=i=>{const{presentation:n}=i;return(()=>{var t=u(L),l=t.firstChild,o=l.firstChild,c=o.nextSibling,s=l.nextSibling,p=s.firstChild,d=p.nextSibling,f=d.nextSibling,g=f.firstChild;return e(o,()=>E(n.date)),e(c,()=>n.venue),e(p,()=>n.title),e(d,()=>n.description),Y(()=>N(g,"href",n.slides)),t})()};return(()=>{var i=u(F),n=i.firstChild,[t,l]=$(n.nextSibling),o=t.nextSibling,c=o.nextSibling,s=c.firstChild,p=s.firstChild,d=p.nextSibling,f=d.nextSibling,[g,v]=$(f.nextSibling),C=g.nextSibling,D=C.nextSibling,[_,P]=$(D.nextSibling);_.nextSibling;var m=c.nextSibling,k=m.firstChild,w=k.nextSibling,R=m.nextSibling,T=R.firstChild,j=T.nextSibling;return e(i,r(M,{children:"Presentations - Jean-Romain Luttringer"}),t,l),e(s,r(b,{href:"/publications",children:"Publications"}),g,v),e(s,r(b,{href:"/projects",children:"Projects"}),_,P),e(w,()=>S.scientific.map(h=>r(a,{presentation:h}))),e(j,()=>S.misc.map(h=>r(a,{presentation:h}))),i})()}export{z as default};
