import{j as t,F as m,q as o,t as a,z as r,B as l,S as q,d as B}from"./index-DRMdPEcN.js";import{S as _,E as y,a as R,P as J}from"./Page-oM0PejsB.js";import{b as N}from"./about-BwH5BNs5.js";import{j as P}from"./js-yaml-mbYHt68G.js";import{p as G}from"./text-C-Nnzz2S.js";/* empty css                 */const Y=`phdStudents: 
  - title: "Towards Eco-Efficient Autonomous Networks: Deep Programmability and Energy-Aware Routing Protocols"
    year: 2025-2028
    ongoing: true
    name: "Florent Hardy"
    supervision: "co-supervision"
    description: "ANR JCJC Project GARDEN"
  
  - title: "Detection and Mitigation of Performance Anomalies in Core Networks"
    year: 2025-2028
    ongoing: true
    name: "Maxime Friess"
    supervision: "co-supervision"
    description: "ANR TSIA Project TURFU"

  - title: "Coordinated Load Balancing in Programmable Networks"
    year: 2026-2029
    ongoing: true
    name: "Céleste Kerlogot"
    supervision: "co-supervision"
    description: "Ministry doctoral grant (MENRT), with Pascal Mérindol and Quentin Bramas."

master2Students:
  - title: "Study of Gray Failures in Computer Networks: Testbed and Diagnosis"
    year: 2026
    ongoing: false
    name: "Céleste Kerlogot"
    supervision: "co-supervision"
    description: "Creation of a testbed to study gray failures in computer networks, and development of diagnosis techniques."


  - title: "Improving energy efficiency of (programmable) networks"
    year: 2025
    ongoing: false
    name: "Florent Hardy"
    supervision: "co-supervision"
    description: "Working on the GARDEN ANR Project to develop and implement solutions for energy-efficient programmable networks."
  
  - title: "Symroute: an efficient, ECMP-aware fast reroute solution"
    year: 2025
    ongoing: false
    name: "Maxime Friess"
    supervision: "co-supervision"
    description: "Developing and evaluating a fast reroute mechanism that works efficiently with Equal-Cost Multi-Path routing environments."
  
  - title: "Study of Gray Failures in Computer Networks: Taxonomy and Data Generation"
    year: 2025
    ongoing: false
    name: "Amina Moalla"
    supervision: "co-supervision"
    description: ""

master1Students:
  - title: "Investigating the use of Neuro-Symbolic AI within computer networks"
    year: 2025
    ongoing: false
    name: "Céleste Kerlogot"
    description: ""

  - title: "GOFOR-SR: A general framework to compute path for segment routing"
    year: 2024
    ongoing: false
    name: "Florent Hardy"
    description: "Developed a flexible framework for computing optimal paths in Segment Routing networks."
  
  - title: "Symroute"
    year: 2024
    ongoing: false
    name: "Maxime Friess"
    description: "Worked on the development of Symroute, a fast reroute solution for network resilience."
  
  - title: "Implementation of Best2cop"
    year: 2020
    ongoing: false
    name: "Thomas Alfroy"
    description: "Implemented the Best2cop algorithm for computing Delay Constrained, Least Cost paths for Segment Routing."

bachelorStudents: []`,A=P.load(Y),j=`scientific:\r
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
`,E=P.load(j),H=e=>new Date(e).toLocaleDateString("en-US",{year:"numeric",month:"long",timeZone:"UTC"}),K=`projects:
  - acronym: "GARDEN"
    # The capital letters spell the acronym: they are highlighted on the page
    name: "leveraGing programmAbility to cReate aDaptive grEen Networks"
    role: "Project Lead"
    lead: true
    funding: "ANR JCJC Project"
    grant: "ANR-24-CE25-6318"
    description: "GARDEN is focused on creating adaptive and energy-efficient network infrastructures through programmable networking technologies."
    duration: "2024 - 2028"
    coordinator: "Jean-Romain Luttringer"
    website: "garden.icube.unistra.fr"
    slides: "https://seafile.unistra.fr/f/5be29aa827b14d4795d2/"

  - acronym: "TURFU"
    name: "Transcending the Usual Rationale for the Future of Ubiquitous NETworks"
    role: "Collaborator"
    lead: false
    funding: "ANR TSIA Project"
    grant: "ANR-24-IAS1-0001"
    description: "TURFU explores novel approaches for next-generation ubiquitous networks, addressing challenges in connectivity, efficiency, and scalability."
    duration: "2024 - 2028"
    coordinator: "Quentin Bramas"
    website: "turfu.icube.unistra.fr"
    slides: "https://seafile.unistra.fr/f/3e7cd8f6c91544778dfb/"
`,W=P.load(K).projects;var Z=a("<span class=acronym>"),O=a("<ol class=path>"),Q=a("<br>"),z=a("<span class=muted>"),V=a("<li><span class=path-step><!$><!/>, <!$><!/></span><span><!$><!/><!$><!/>"),k=a("<p>"),X=a("<p class=muted><!$><!/>. <!$><!/>, <!$><!/>. <!$><!/><span class=grant>"),ee=a("<p class=links><!$><!/><!$><!/>"),ne=a("<strong>"),te=a("<a href=/publications>Publications"),M=a("<p class=muted>"),re=a("<p class=links>");const ie=e=>t(m,{get each(){return e.name.split(/([A-Z]+)/)},children:n=>/^[A-Z]+$/.test(n)?(()=>{var i=o(Z);return r(i,n),i})():n}),T=[...A.phdStudents.map(e=>({...e,level:"PhD"})),...A.master2Students.map(e=>({...e,level:"Master 2"})),...A.master1Students.map(e=>({...e,level:"Master 1"}))],oe=Array.from(new Set(T.map(e=>e.name))).map(e=>{const n=T.filter(i=>i.name===e);return{name:e,path:n,current:n.some(i=>i.ongoing)}}),F=e=>t(m,{get each(){return oe.filter(n=>n.current===e.current)},children:(n,i)=>t(y,{get label(){return i()===0?e.label:""},get title(){return n.name},get children(){var c=o(O);return r(c,t(m,{get each(){return n.path},children:s=>(()=>{var g=o(V),u=g.firstChild,d=u.firstChild,[f,S]=l(d.nextSibling),v=f.nextSibling,h=v.nextSibling,[w,x]=l(h.nextSibling),p=u.nextSibling,$=p.firstChild,[b,C]=l($.nextSibling),U=b.nextSibling,[I,L]=l(U.nextSibling);return r(u,()=>s.level,f,S),r(u,()=>G(s.year),w,x),r(p,()=>s.title,b,C),r(p,t(q,{get when(){return s.ongoing&&s.description},get children(){return[o(Q),(()=>{var D=o(z);return r(D,()=>s.description),D})()]}}),I,L),B(()=>g.classList.toggle("ongoing",!!s.ongoing)),g})()})),c}})});function de(){return t(J,{name:"research",title:"Research",summary:"Projects, students, talks and awards. Papers have their own page.",get children(){return[t(_,{id:"projects",title:"Projects",get children(){return t(m,{each:W,children:e=>t(y,{get id(){return e.acronym.toLowerCase()},get label(){return(()=>{var n=o(ne);return r(n,()=>e.acronym),n})()},get title(){return t(ie,{get name(){return e.name}})},get children(){return[(()=>{var n=o(k);return r(n,()=>e.description),n})(),(()=>{var n=o(X),i=n.firstChild,[c,s]=l(i.nextSibling),g=c.nextSibling,u=g.nextSibling,[d,f]=l(u.nextSibling),S=d.nextSibling,v=S.nextSibling,[h,w]=l(v.nextSibling),x=h.nextSibling,p=x.nextSibling,[$,b]=l(p.nextSibling),C=$.nextSibling;return r(n,()=>e.role,c,s),r(n,()=>e.funding,d,f),r(n,()=>G(e.duration),h,w),r(n,()=>!e.lead&&`Coordinated by ${e.coordinator}. `,$,b),r(C,()=>e.grant),n})(),(()=>{var n=o(ee),i=n.firstChild,[c,s]=l(i.nextSibling),g=c.nextSibling,[u,d]=l(g.nextSibling);return r(n,t(R,{get href(){return`https://${e.website}`},get children(){return e.website}}),c,s),r(n,t(R,{get href(){return e.slides},children:"Slides"}),u,d),n})()]}})})}}),t(_,{id:"students",title:"Supervised students",get children(){return[t(F,{label:"Current",current:!0}),t(F,{label:"Past",current:!1})]}}),t(_,{id:"presentations",title:"Presentations",get lead(){return["The slides of a paper are with the paper, in ",o(te),"."]},get children(){return t(m,{get each(){return[...E.scientific,...E.misc]},children:e=>t(y,{get label(){return H(e.date)},get title(){return e.title},get children(){return[(()=>{var n=o(k);return r(n,()=>e.description),n})(),(()=>{var n=o(M);return r(n,()=>e.venue),n})(),(()=>{var n=o(re);return r(n,t(R,{get href(){return e.slides},children:"Slides"})),n})()]}})})}}),t(_,{id:"awards",title:"Awards",get children(){return t(m,{each:N,children:(e,n)=>t(y,{get label(){return N[n()-1]?.year===e.year?"":e.year},get title(){return e.title},get children(){return[(()=>{var i=o(k);return r(i,()=>e.work),i})(),(()=>{var i=o(M);return r(i,()=>e.note),i})()]}})})}})]}})}export{de as default};
