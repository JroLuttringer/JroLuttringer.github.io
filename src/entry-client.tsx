// @refresh reload
import { mount, StartClient } from "@solidjs/start/client";

const { pathname, search, hash } = window.location;

if (pathname !== "/" && pathname.endsWith("/")) {
  // Pages are published as /publications.html, so GitHub Pages answers
  // /publications/ with the 404 page. Send those visitors to /publications.
  window.location.replace(pathname.replace(/\/+$/, "") + search + hash);
} else {
  mount(() => <StartClient />, document.getElementById("app")!);
}
