import { Title } from "@solidjs/meta";
import { For } from "solid-js";
import { Contact, Portrait } from "~/components/Contact";
import { External } from "~/components/Page";
import { quotes } from "~/lib/content";
import "./index.css";

export default function Home() {
  return (
    <div class="page page-home">
      <Title>Jean-Romain Luttringer</Title>
      <div class="hero">
        <h1>
          Jean-Romain
          <br />
          Luttringer
        </h1>
        <p>
          I’m an assistant professor at the University of Strasbourg. I mainly look for better ways to get data across a
          network, even when it breaks. The rest of the time, I <em>try</em> to explain it all to students.
        </p>
      </div>

      <div class="content home-content">
        <div class="home-text">
          <section>
            <h2>Research</h2>
            <p>
              I work on path computation in all its forms: finding efficient paths, keeping good ones when something
              fails, and saving energy with <a href="/research#garden">GARDEN</a>, the project I lead.
            </p>
            <p>
              Three papers to start with:{" "}
              <a href="/publications#a-simple-and-general-operational-framework-to-deploy">optimal source routing</a>{" "}
              (ToN 2025),{" "}
              <a href="/publications#a-fast-convergence-routing-of-the-hot-potato">faster hot-potato routing</a>{" "}
              (INFOCOM 2021), and, since “all its forms” includes time travel,{" "}
              <a href="/publications#on-time-travel-planning-in-dynamic-graphs">planning trips through time</a>{" "}
              (TCS 2025).
            </p>
            <p>
              See all <a href="/publications">publications</a>, <a href="/research#presentations">presentations</a>,{" "}
              <a href="/research#projects">projects</a> and <a href="/research#students">supervised students</a>.
            </p>
          </section>

          <section>
            <h2>Teaching</h2>
            <p>
              I teach at the IUT Robert Schuman, and a bit at the UFR Math Info. It’s mostly networking, from learning
              about switches and routers to <a href="/teaching#network-programming">C sockets</a> and{" "}
              <a href="/teaching#programmable-networks">programmable networks</a>, but also how to{" "}
              <a href="/teaching#production-pipeline-automation">build and deliver software</a>.
            </p>
            <p>
              See all <a href="/teaching#courses">courses and materials</a>.
            </p>
          </section>

          <section>
            <h2>Tools</h2>
            <p>
              I like to build small tools, often because a drawing explains things better than I do. Some are useful:{" "}
              <External href="https://jro.pages.unistra.fr/stpviz/">Net Playground</External> to teach about switches
              and routers, the <External href="https://jro.pages.unistra.fr/gst/">Graphic Subnetting Tool</External> to
              teach address plans, and{" "}
              <External href="https://jro.pages.unistra.fr/thesignalfrontier/">The Signal Frontier</External> to show
              how long messages take to reach various points in space.
            </p>
            <p>
              And <a href="/tools#less-useful">some are less useful</a>.
            </p>
          </section>
        </div>

        <div>
          <section class="quotes">
            <h2>What colleagues say</h2>
            <For each={quotes}>
              {(quote) => (
                <blockquote>
                  <p>“{quote.text}”</p>
                  <footer>{quote.signature}</footer>
                </blockquote>
              )}
            </For>
          </section>
          <footer class="signature">
            <Portrait />
            <div>
              <p>ICube lab, University of Strasbourg</p>
              <Contact />
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
