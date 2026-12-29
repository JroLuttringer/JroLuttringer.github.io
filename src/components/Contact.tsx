import { createSignal, Show } from "solid-js";
import { External } from "./Page";

const PROFILES = [
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=ig-hmVcAAAAJ" },
  { label: "ORCID", href: "https://orcid.org/0000-0002-1809-7723" },
];

/** The address is only put together on click, to keep it away from robots. */
const Email = () => {
  const [address, setAddress] = createSignal("");
  const open = () => {
    setAddress(["jr", ".", "luttringer", "@", "unistra", ".", "fr"].join(""));
    window.location.href = `mailto:${address()}`;
  };
  return (
    <Show
      when={address()}
      fallback={
        <button type="button" class="link" onClick={open}>
          Email
        </button>
      }
    >
      <a href={`mailto:${address()}`}>{address()}</a>
    </Show>
  );
};

export const Contact = () => (
  <p class="links">
    <Email />
    {PROFILES.map((profile) => (
      <External href={profile.href}>{profile.label}</External>
    ))}
  </p>
);

export const Portrait = () => <img class="portrait" src="/images/jro-pic.jpg" alt="Jean-Romain Luttringer" />;
