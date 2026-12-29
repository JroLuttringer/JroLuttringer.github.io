import { MetaProvider, Title } from "@solidjs/meta";
import { Router } from "@solidjs/router";
import { FileRoutes } from "@solidjs/start/router";
import Layout from "~/components/Layout";
import "@fontsource-variable/jost/wght.css";
import "@fontsource-variable/jost/wght-italic.css";
import "./app.css";

// Load the styles of every page upfront: a stylesheet arriving after a page is
// displayed shifts its content, and links such as /publications#... miss their target.
import.meta.glob("./routes/*.css", { eager: true });

export default function App() {
  return (
    <MetaProvider>
      <Title>Jean-Romain Luttringer</Title>
      <Router root={Layout}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
