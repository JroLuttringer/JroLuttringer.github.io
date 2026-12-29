import{j as t,F as w,q as o,t as a,z as n,B as l,S as T}from"./index-DRMdPEcN.js";import{S as P,E as x,a as y,P as B}from"./Page-DU7HXtg_.js";import{j as I}from"./js-yaml-mbYHt68G.js";import{s as N,p as L}from"./text-C-Nnzz2S.js";const E=`currentCourses:\r
  - title: "Production Pipeline Automation"\r
    level: "BUT3"\r
    duration: "2023 - Present"\r
    volume: "8h CI, 12h TP"\r
    description: "Covers Git workflows and continuous integration."\r
    role: "coordinator"\r
    materials: "https://but-a51-jr-luttringer-7e7d4bad8120b0e767389ef8c6511c447589cdeaa.pages.unistra.fr/"\r
  \r
  - title: "Programmable Networks"\r
    level: "Master 2"\r
    duration: "2022 - Present" \r
    volume: "8h CM (2023), 14h TP"\r
    description: "Introduces software-defined networking and P4-based programmable data planes through P4Utils."\r
    role: "co-coordinator"\r
    materials: "https://seafile.unistra.fr/d/a506d1e1749a4f88b4bb/"\r
  \r
  - title: "Software Development Quality"\r
    level: "BUT3"\r
    duration: "2023 - Present"\r
    volume: "14h CI + 24h TP"\r
    description: "Explores continuous delivery and practical software development techniques."\r
    role: "instructor"\r
    materials: ""\r
  \r
  - title: "Introduction to Networking"\r
    level: "BUT1"\r
    duration: "2022 - Present"\r
    volume: "14h TD + 34h TP"\r
    description: "Introduces Layer 2 and Layer 3 networking, from switching and STP to routing."\r
    role: "coordinator"\r
    materials: ""\r
  \r
  - title: "Network Programming"\r
    level: "BUT2"\r
    duration: "2023 - Present"\r
    volume: "6h CM, 24h TP"\r
    description: "Develops networked applications using C sockets."\r
    role: "coordinator"\r
    materials: "https://wemmert.pages.unistra.fr/s32/"\r
\r
previousCourses:\r
  - title: "Computer Architecture"\r
    level: "B.Sc. 1st year"\r
    duration: "2019 - 2020"\r
    description: "Introduced computer architecture through the CARDIAC model, assembly, and C."\r
    role: "instructor"\r
    materials: ""\r
  \r
  - title: "Local Networks"\r
    level: "Pro. B.Sc."\r
    duration: "2019 - 2020"\r
    description: "Covered local-area networking concepts, including VLANs and the Spanning Tree Protocol."\r
    role: "instructor"\r
    materials: ""\r
  \r
  - title: "Local Networks"\r
    level: "B.Sc. 2nd year"\r
    duration: "2020 - 2023"\r
    description: "Explored switched networks, VLANs, STP, and error-correcting codes."\r
    role: "co-coordinator"\r
    materials: "https://seafile.unistra.fr/d/73c2aff79cf94453a981/"\r
  \r
  - title: "Network Algorithms"\r
    level: "B.Sc. 3rd year"\r
    duration: "2019 - 2023"\r
    description: "Studied transport-layer concepts and network algorithms through C socket programming."\r
    role: "co-coordinator"\r
    materials: "https://seafile.unistra.fr/d/3f43f34b1090480dafa1/"\r
  \r
  - title: "Inter-Domain Routing"\r
    level: "Master 1"\r
    duration: "2021 - 2024"\r
    description: "Examined inter-domain routing, MPLS, and virtual private network technologies."\r
    role: "co-coordinator"\r
    materials: "https://seafile.unistra.fr/d/7df9d1fd7d414220b455/"\r
  \r
  - title: "TCP/IP"\r
    level: "Eng. School"\r
    duration: "2022 - 2023"\r
    description: "Covered TCP/IP networking fundamentals, from switching and VLANs to routing."\r
    role: "instructor"\r
    materials: ""\r
\r
  - title: "Project"\r
    level: "Eng. School"\r
    duration: "2022 - 2023"\r
    description: "Supervised a project focused on error-correcting codes."\r
    role: "instructor"\r
    materials: ""\r
\r
  - title: "Systems Programming"\r
    level: "B.Sc. 2nd year"\r
    duration: "2022 - 2023"\r
    description: "Covered C language primitives, processes, and multithreaded programming."\r
    role: "instructor"\r
    materials: ""\r
    \r
  - title: "IP Networks"\r
    level: "B.Sc. 2nd year"\r
    duration: "2022 - 2023"\r
    description: "Introduced Layer 2 switching and Layer 3 IP networking principles."\r
    role: "instructor"\r
    materials: ""\r
\r
terSubjects:\r
  column1:\r
    - "GOFOR-SR, a generic SR optimization framework"\r
    - "P4 State of the art"\r
    - "YARGG, topology generator"\r
    - "Blockchain and Lightning Network"\r
    - "Data-plane Fast Re-route"\r
    - "P4Dummies, Generating code for programmable networks"\r
    - "BGP Blackjack"\r
    - "Quality of Service with Segment Routing"\r
    - "Lord of the Links: Evolving Network Topologies"\r
\r
  \r
  column2:\r
    - "The Insecurity of BGP"\r
    - "BGP is Turing-Complete"\r
    - "Towards Neuro-Symbolic AI for Network Diagnostics"\r
    - "Visualizing OPTIC, an inter-intradomain FRR solution"\r
    - "Visualizing Best2cop, a DCLC algorithm"\r
    - "Visualizing Time-traveling algorithms"\r
    - "Checking the coherence of time-travels to prevent paradoxes"\r
    - "Back to the Future: Evaluating Green Networking Solutions"\r
`,g=I.load(E);var _=a("<ul class=plain>"),j=a("<p>"),R=a("<p class=muted><!$><!/>, <!$><!/>, since <!$><!/>"),A=a("<p class=links>"),D=a("<i lang=fr>travaux d’étude et de recherche"),G=a("<li>"),M=a("<li><!$><!/> <span class=muted><!$><!/>, <!$><!/>");const b=["BUT1","BUT2","BUT3","Master 1","Master 2"],k=[...g.currentCourses].sort((r,i)=>b.indexOf(r.level)-b.indexOf(i.level));function O(){return t(B,{name:"teaching",title:"Teaching",summary:"Courses, with their materials when they’re public, and topics for student projects.",get children(){return[t(P,{id:"courses",title:"Courses and materials",get children(){return t(w,{each:k,children:(r,i)=>t(x,{get id(){return N(r.title)},get label(){return k[i()-1]?.level===r.level?"":r.level},get title(){return r.title},get children(){return[(()=>{var e=o(j);return n(e,()=>r.description),e})(),(()=>{var e=o(R),m=e.firstChild,[s,p]=l(m.nextSibling),h=s.nextSibling,c=h.nextSibling,[d,u]=l(c.nextSibling),v=d.nextSibling,f=v.nextSibling,[S,$]=l(f.nextSibling);return n(e,()=>r.volume,s,p),n(e,()=>r.role,d,u),n(e,()=>r.duration.slice(0,4),S,$),e})(),t(T,{get when(){return r.materials},get children(){var e=o(A);return n(e,t(y,{get href(){return r.materials},children:"Course materials"})),e}})]}})})}}),t(P,{id:"ter",title:"TER subjects",get lead(){return["Topics I’ve proposed for student research projects (",o(D),")."]},get children(){var r=o(_);return n(r,t(w,{get each(){return[...g.terSubjects.column1,...g.terSubjects.column2]},children:i=>(()=>{var e=o(G);return n(e,i),e})()})),r}}),t(P,{id:"past",title:"Past courses",get children(){var r=o(_);return n(r,t(w,{get each(){return g.previousCourses},children:i=>(()=>{var e=o(M),m=e.firstChild,[s,p]=l(m.nextSibling),h=s.nextSibling,c=h.nextSibling,d=c.firstChild,[u,v]=l(d.nextSibling),f=u.nextSibling,S=f.nextSibling,[$,C]=l(S.nextSibling);return n(e,()=>i.title,s,p),n(c,()=>i.level,u,v),n(c,()=>L(i.duration),$,C),e})()})),r}})]}})}export{O as default};
