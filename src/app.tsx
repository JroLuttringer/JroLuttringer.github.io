import { Suspense, type ParentProps } from "solid-js";
import { MetaProvider, Title } from "@solidjs/meta";
import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import Navbar from "~/components/layout/Navbar";
import "@fontsource-variable/overpass/wght.css";
import "@fontsource-variable/overpass/wght-italic.css";
import "./app.css";

// Load the styles of every page upfront: a stylesheet arriving after a page is
// displayed shifts its content, and links such as /publications#... miss their target.
import.meta.glob("./{routes,sections}/*.css", { eager: true });

const Layout = (props: ParentProps) => {
  return (
    <>
      <Navbar />
      <main>
        <Suspense>{props.children}</Suspense>
      </main>
    </>
  );
};

export default function App() {
  return (
    <MetaProvider>
      <Title>Jean-Romain Luttringer | Academic Portfolio</Title>
      <Router root={Layout}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
