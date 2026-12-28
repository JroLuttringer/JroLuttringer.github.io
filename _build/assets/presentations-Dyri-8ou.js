import{i as u,n as g,k as e,b as s,t as x,T as M,p as T,q as Y}from"./index-DeenVQ-l.js";import{j as y}from"./js-yaml-mbYHt68G.js";import{A as b}from"./components-DQYw5lKE.js";const A=`scientific:\r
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
`,S=y.load(A),E=l=>new Date(l).toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric",timeZone:"UTC"});var L=x('<article class=row><div class=row-label><p></p><p></p></div><div class=row-main><h3></h3><p></p><div class=links><a target=_blank rel="noopener noreferrer">View Slides'),N=x("<div><!$><!/><header class=page-heading><h1>Presentations</h1></header><div class=presentations-note><p>This page contains standalone presentations. For slides related to scientific papers, please visit the <!$><!/> section. For project presentation slides, please visit the <!$><!/> section.</p></div><section class=section><h2>Scientific Presentations</h2><div></div></section><section class=section><h2>Miscellaneous Presentations</h2><div>");function U(){const l=n=>{const{presentation:i}=n;return(()=>{var t=u(L),a=t.firstChild,o=a.firstChild,c=o.nextSibling,r=a.nextSibling,d=r.firstChild,p=d.nextSibling,f=p.nextSibling,h=f.firstChild;return e(o,()=>E(i.date)),e(c,()=>i.venue),e(d,()=>i.title),e(p,()=>i.description),T(()=>Y(h,"href",i.slides)),t})()};return(()=>{var n=u(N),i=n.firstChild,[t,a]=g(i.nextSibling),o=t.nextSibling,c=o.nextSibling,r=c.firstChild,d=r.firstChild,p=d.nextSibling,[f,h]=g(p.nextSibling),v=f.nextSibling,C=v.nextSibling,[_,D]=g(C.nextSibling);_.nextSibling;var m=c.nextSibling,w=m.firstChild,P=w.nextSibling,R=m.nextSibling,j=R.firstChild,k=j.nextSibling;return e(n,s(M,{children:"Presentations - Jean-Romain Luttringer"}),t,a),e(r,s(b,{href:"/publications",children:"Publications"}),f,h),e(r,s(b,{href:"/projects",children:"Projects"}),_,D),e(P,()=>S.scientific.map($=>s(l,{presentation:$}))),e(k,()=>S.misc.map($=>s(l,{presentation:$}))),n})()}export{U as default};
