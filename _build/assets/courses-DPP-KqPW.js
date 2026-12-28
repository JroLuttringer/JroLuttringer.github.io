import{i as o,n as l,k as e,b as t,t as a,T as I,F as x,S as T,p as N,q as L}from"./index-DeenVQ-l.js";import{j as R}from"./js-yaml-mbYHt68G.js";const A=`currentCourses:\r
  - title: "Production Pipeline Automation"\r
    level: "BUT3"\r
    duration: "2023 - Present"\r
    volume: "8h CI, 12h TP"\r
    description: "Covers Git workflows and continuous integration."\r
    role: "coordinator"\r
    materials: "https://seafile.unistra.fr/d/f2e3240bf7a94857ba70/"\r
  \r
  - title: "Programmable Networks"\r
    level: "Master 2"\r
    duration: "2022 - Present" \r
    volume: "8h CM (2023), 14h TP"\r
    description: "Introduces software-defined networking and P4-based programmable data planes through P4Utils."\r
    role: "co-coordinator"\r
    materials: "https://seafile.unistra.fr/d/a506d1e1749a4f88b4bb/"\r
  \r
  - title: "Development Quality"\r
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
    volume: "12h TD + 34h TP"\r
    description: "Introduces Layer 2 and Layer 3 networking, from switching and STP to routing."\r
    role: "instructor"\r
    materials: ""\r
  \r
  - title: "Network Programming"\r
    level: "BUT2"\r
    duration: "2023 - Present"\r
    volume: "24h TP" \r
    description: "Develops networked applications using C sockets."\r
    role: "instructor"\r
    materials: ""\r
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
`,$=R.load(A);var E=a("<p>"),j=a('<div class=links><a target=_blank rel="noopener noreferrer">Materials'),D=a("<span>"),G=a('<article class="row course-row"><div class=row-label></div><div class=row-main><h3></h3><!$><!/><!$><!/></div><div class=course-facts><span class=course-level></span><span></span><!$><!/>'),M=a("<div><!$><!/><header class=page-heading><h1>Courses & Materials</h1><p class=page-summary>An overview of current and past teachings with access to course material when it is publicly available.</p></header><section class=section><h2>Current Courses</h2><!$><!/></section><section class=section><h2>Previous Courses</h2><!$><!/></section><section class=section><h2>TER Subjects</h2><p class=section-summary>Research-oriented project topics proposed for supervised TER work.</p><ul class=ter-list>"),F=a("<li>");const V=r=>{switch(r){case"coordinator":return"Coordinator";case"co-coordinator":return"Co-coordinator";default:return"Instructor"}},B=r=>(()=>{var g=o(G),s=g.firstChild,i=s.nextSibling,m=i.firstChild,c=m.nextSibling,[h,S]=l(c.nextSibling),w=h.nextSibling,[_,u]=l(w.nextSibling),p=i.nextSibling,v=p.firstChild,f=v.nextSibling,b=f.nextSibling,[C,k]=l(b.nextSibling);return e(s,()=>r.course.duration),e(m,()=>r.course.title),e(i,t(T,{get when(){return r.course.description},get children(){var n=o(E);return e(n,()=>r.course.description),n}}),h,S),e(i,t(T,{get when(){return r.course.materials},get children(){var n=o(j),P=n.firstChild;return N(()=>L(P,"href",r.course.materials)),n}}),_,u),e(v,()=>r.course.level),e(f,()=>V(r.course.role)),e(p,t(T,{get when(){return r.course.volume},get children(){var n=o(D);return e(n,()=>r.course.volume),n}}),C,k),g})();function O(){return(()=>{var r=o(M),g=r.firstChild,[s,i]=l(g.nextSibling),m=s.nextSibling,c=m.nextSibling,h=c.firstChild,S=h.nextSibling,[w,_]=l(S.nextSibling),u=c.nextSibling,p=u.firstChild,v=p.nextSibling,[f,b]=l(v.nextSibling),C=u.nextSibling,k=C.firstChild,n=k.nextSibling,P=n.nextSibling;return e(r,t(I,{children:"Courses & Materials - Jean-Romain Luttringer"}),s,i),e(c,t(x,{get each(){return $.currentCourses},children:d=>t(B,{course:d})}),w,_),e(u,t(x,{get each(){return $.previousCourses},children:d=>t(B,{course:d})}),f,b),e(P,t(x,{get each(){return[...$.terSubjects.column1,...$.terSubjects.column2]},children:d=>(()=>{var y=o(F);return e(y,d),y})()})),r})()}export{O as default};
