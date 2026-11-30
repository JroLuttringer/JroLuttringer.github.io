import { Title } from "@solidjs/meta";
import { A } from "@solidjs/router";

export default function NotFound() {
  return (
    <div class="container page-shell">
      <Title>Page Not Found - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <p class="page-kicker">Error 404</p>
        <h1>Page Not Found</h1>
        <p class="page-summary">
          This page does not exist or has moved. You can go back to the <A href="/">home page</A> or
          use the menu above.
        </p>
      </header>
    </div>
  );
}
