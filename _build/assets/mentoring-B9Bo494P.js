import{i as t,z as r,k as e,b as l,t as i,a as M,S as b,F as K,T as O}from"./index-Bt17R3W-.js";import{j as q}from"./js-yaml-mbYHt68G.js";const U=`phdStudents: \r
  - title: "Towards Eco-Efficient Autonomous Networks: Deep Programmability and Energy-Aware Routing Protocols"\r
    year: 2025-2028\r
    ongoing: true\r
    name: "Florent Hardy"\r
    supervision: "co-supervision"\r
    description: "ANR JCJC Project GARDEN"\r
  \r
  - title: "Detection and Mitigation of Performance Anomalies in Core Networks"\r
    year: 2025-2028\r
    ongoing: true\r
    name: "Maxime Friess"\r
    supervision: "co-supervision"\r
    description: "ANR TSIA Project TURFU"\r
\r
  - title: "Coordinated Load Balancing in Programmable Networks"\r
    year: 2026-2029\r
    ongoing: true\r
    name: "Céleste Kerlogot"\r
    supervision: "co-supervision"\r
    description: "Ministry doctoral grant (MENRT), with Pascal Mérindol and Quentin Bramas."\r
\r
master2Students:\r
  - title: "Study of Gray Failures in Computer Networks: Testbed and Diagnosis"\r
    year: 2026\r
    ongoing: false\r
    name: "Céleste Kerlogot"\r
    supervision: "co-supervision"\r
    description: "Creation of a testbed to study gray failures in computer networks, and development of diagnosis techniques."\r
\r
\r
  - title: "Improving energy efficiency of (programmable) networks"\r
    year: 2025\r
    ongoing: false\r
    name: "Florent Hardy"\r
    supervision: "co-supervision"\r
    description: "Working on the GARDEN ANR Project to develop and implement solutions for energy-efficient programmable networks."\r
  \r
  - title: "Symroute: an efficient, ECMP-aware fast reroute solution"\r
    year: 2025\r
    ongoing: false\r
    name: "Maxime Friess"\r
    supervision: "co-supervision"\r
    description: "Developing and evaluating a fast reroute mechanism that works efficiently with Equal-Cost Multi-Path routing environments."\r
  \r
  - title: "Study of Gray Failures in Computer Networks: Taxonomy and Data Generation"\r
    year: 2025\r
    ongoing: false\r
    name: "Amina Moalla"\r
    supervision: "co-supervision"\r
    description: ""\r
\r
master1Students:\r
  - title: "Investigating the use of Neuro-Symbolic AI within computer networks"\r
    year: 2025\r
    ongoing: false\r
    name: "Céleste Kerlogot"\r
    description: ""\r
\r
  - title: "GOFOR-SR: A general framework to compute path for segment routing"\r
    year: 2024\r
    ongoing: false\r
    name: "Florent Hardy"\r
    description: "Developed a flexible framework for computing optimal paths in Segment Routing networks."\r
  \r
  - title: "Symroute"\r
    year: 2024\r
    ongoing: false\r
    name: "Maxime Friess"\r
    description: "Worked on the development of Symroute, a fast reroute solution for network resilience."\r
  \r
  - title: "Implementation of Best2cop"\r
    year: 2020\r
    ongoing: false\r
    name: "Thomas Alfroy"\r
    description: "Implemented the Best2cop algorithm for computing Delay Constrained, Least Cost paths for Segment Routing."\r
\r
bachelorStudents: []`,x=q.load(U);var W=i('<section class=mentoring-section><h2></h2><div class="students-list stagger-in">'),z=i("<span class=status-badge>Current"),Q=i("<span class=supervision> · <!$><!/>"),Y=i("<p class=student-description>"),V=i('<p class="student-description student-description-muted">Ongoing work'),X=i("<article class=student-row><div class=student-meta><!$><!/><span class=year-badge></span></div><div class=student-main><h3 class=student-title></h3><p class=student-name><!$><!/><!$><!/></p><!$><!/><!$><!/>"),Z=i('<div class="student-row empty-card"><p>No student listed yet.'),ee=i('<div class="container page-shell page-enter"><!$><!/><header class="page-heading fade-in"><p class=page-kicker>Supervision</p><h1>Mentoring</h1><p class=page-summary>Current and past student supervision across doctoral, master, and bachelor levels. For TER projects, see the Courses page.</p></header><div class=mentoring-container><!$><!/><!$><!/><!$><!/><!$><!/>');function te(){const $=(g,h=[])=>(()=>{var c=t(W),_=c.firstChild,w=_.nextSibling;return e(_,g),e(w,(()=>{var o=M(()=>h.length>0);return()=>o()?l(K,{each:h,children:n=>{const d=n.ongoing;return(()=>{var p=t(X),m=p.firstChild,f=m.firstChild,[S,C]=r(f.nextSibling),v=S.nextSibling,u=m.nextSibling,y=u.firstChild,s=y.nextSibling,k=s.firstChild,[N,A]=r(k.nextSibling),F=N.nextSibling,[P,D]=r(F.nextSibling),E=s.nextSibling,[R,T]=r(E.nextSibling),j=R.nextSibling,[G,I]=r(j.nextSibling);return p.classList.toggle("is-current",!!d),e(m,l(b,{when:d,get children(){return t(z)}}),S,C),e(v,()=>n.year),e(y,()=>n.title),e(s,()=>n.name,N,A),e(s,l(b,{get when(){return n.supervision},get children(){var a=t(Q),B=a.firstChild,L=B.nextSibling,[H,J]=r(L.nextSibling);return e(a,()=>n.supervision,H,J),a}}),P,D),e(u,l(b,{get when(){return M(()=>!!n.description)()&&n.description.trim().length>0},get children(){var a=t(Y);return e(a,()=>n.description),a}}),R,T),e(u,l(b,{get when(){return M(()=>!!n.ongoing)()&&(!n.description||n.description.trim().length===0)},get children(){return t(V)}}),G,I),p})()}}):t(Z)})()),c})();return(()=>{var g=t(ee),h=g.firstChild,[c,_]=r(h.nextSibling),w=c.nextSibling,o=w.nextSibling,n=o.firstChild,[d,p]=r(n.nextSibling),m=d.nextSibling,[f,S]=r(m.nextSibling),C=f.nextSibling,[v,u]=r(C.nextSibling),y=v.nextSibling,[s,k]=r(y.nextSibling);return e(g,l(O,{children:"Mentoring - Jean-Romain Luttringer"}),c,_),e(o,()=>$("PhD Students",x.phdStudents),d,p),e(o,()=>$("Master 2 Students",x.master2Students),f,S),e(o,()=>$("Master 1 Students",x.master1Students),v,u),e(o,()=>$("Bachelor Students",x.bachelorStudents),s,k),g})()}export{te as default};
