// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";

// Scale of the drawings (see src/world), set before the first paint
const scale = `(function () {
  var root = document.documentElement;
  function fit() {
    var width = root.clientWidth;
    root.style.setProperty("--s", String(innerWidth < 1000 ? Math.min(width / 390, 1.5) : Math.min(width / 1280, 1)));
  }
  fit();
  addEventListener("resize", fit);
})();`;

// "async" waits for all content, so the static HTML is complete without JavaScript.
export default createHandler(() => (
  <StartServer
    document={({ assets, children, scripts }) => (
      <html lang="en">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
          <script innerHTML={scale} />
          {assets}
        </head>
        <body>
          <div id="app">{children}</div>
          {scripts}
        </body>
      </html>
    )}
  />
), { mode: "async" });
