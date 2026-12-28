import{i,n as t,k as e,b as l,t as r,a as N,S as y,F as q,T as U}from"./index-DeenVQ-l.js";import{j as W}from"./js-yaml-mbYHt68G.js";const Q=`phdStudents: 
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

bachelorStudents: []`,w=W.load(Q);var Y=r("<section class=section><h2></h2><div>"),z=r("<span class=status-current>Current"),V=r("<span class=supervision>, <!$><!/>"),X=r("<p>"),Z=r("<p class=row-detail>Ongoing work"),ee=r("<article class=row><div class=row-label><!$><!/><!$><!/></div><div class=row-main><h3></h3><p class=student-name><!$><!/><!$><!/></p><!$><!/><!$><!/>"),ne=r("<div class=row><p class=row-label>No student listed yet."),te=r("<div><!$><!/><header class=page-heading><h1>Mentoring</h1><p class=page-summary>Current and past student supervision across doctoral, master, and bachelor levels. For TER projects, see the Courses page.</p></header><div><!$><!/><!$><!/><!$><!/><!$><!/>");function oe(){const p=(g,d=[])=>(()=>{var c=i(Y),u=c.firstChild,x=u.nextSibling;return e(u,g),e(x,(()=>{var o=N(()=>d.length>0);return()=>o()?l(q,{each:d,children:n=>{const $=n.ongoing;return(()=>{var _=i(ee),s=_.firstChild,h=s.firstChild,[f,C]=t(h.nextSibling),S=f.nextSibling,[k,M]=t(S.nextSibling),m=s.nextSibling,v=m.firstChild,b=v.nextSibling,F=b.firstChild,[R,P]=t(F.nextSibling),D=R.nextSibling,[E,T]=t(D.nextSibling),j=b.nextSibling,[A,G]=t(j.nextSibling),I=A.nextSibling,[B,H]=t(I.nextSibling);return e(s,()=>n.year,f,C),e(s,l(y,{when:$,get children(){return i(z)}}),k,M),e(v,()=>n.title),e(b,()=>n.name,R,P),e(b,l(y,{get when(){return n.supervision},get children(){var a=i(V),J=a.firstChild,K=J.nextSibling,[L,O]=t(K.nextSibling);return e(a,()=>n.supervision,L,O),a}}),E,T),e(m,l(y,{get when(){return N(()=>!!n.description)()&&n.description.trim().length>0},get children(){var a=i(X);return e(a,()=>n.description),a}}),A,G),e(m,l(y,{get when(){return N(()=>!!n.ongoing)()&&(!n.description||n.description.trim().length===0)},get children(){return i(Z)}}),B,H),_})()}}):i(ne)})()),c})();return(()=>{var g=i(te),d=g.firstChild,[c,u]=t(d.nextSibling),x=c.nextSibling,o=x.nextSibling,n=o.firstChild,[$,_]=t(n.nextSibling),s=$.nextSibling,[h,f]=t(s.nextSibling),C=h.nextSibling,[S,k]=t(C.nextSibling),M=S.nextSibling,[m,v]=t(M.nextSibling);return e(g,l(U,{children:"Mentoring - Jean-Romain Luttringer"}),c,u),e(o,()=>p("PhD Students",w.phdStudents),$,_),e(o,()=>p("Master 2 Students",w.master2Students),h,f),e(o,()=>p("Master 1 Students",w.master1Students),S,k),e(o,()=>p("Bachelor Students",w.bachelorStudents),m,v),g})()}export{oe as default};
