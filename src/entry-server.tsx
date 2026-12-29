// @refresh reload
import { createHandler, StartServer } from "@solidjs/start/server";
import { VIEWS } from "./world/views";

// The drawings are scaled to the window. This runs before the first paint, so that nothing moves.
// The styles switch to the drawings for phones at the same width: @media (max-width: 999px)
const setScale = `(function () {
  var html = document.documentElement;
  function fit() {
    var width = html.clientWidth;
    var scale = innerWidth <= 999 ? Math.min(width / ${VIEWS.phone.home.width}, 1.5) : Math.min(width / ${VIEWS.desk.home.width}, 1);
    html.style.setProperty("--scale", String(scale));
  }
  fit();
  addEventListener("resize", fit);
})();`;

// "async" waits for all content, so the static HTML is complete without JavaScript.
export default createHandler(
  () => (
    <StartServer
      document={({ assets, children, scripts }) => (
        <html lang="en">
          <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <link rel="icon" type="image/svg+xml" href="/images/favicon.svg" />
            <script innerHTML={setScale} />
            {assets}
          </head>
          <body>
            <div id="app">{children}</div>
            {scripts}
          </body>
        </html>
      )}
    />
  ),
  { mode: "async" },
);
