import { Title } from "@solidjs/meta";
import { Show, createSignal } from "solid-js";
import "./index.css";


export default function Home() {
  const [emailRevealed, setEmailRevealed] = createSignal(false);
  const emailAddress = () => {
    const user = ["jr", ".", "luttringer"].join("");
    const domain = ["unistra", ".", "fr"].join("");
    return `${user}@${domain}`;
  };
  const obfuscatedEmail = () => ["jr", "[dot]", "luttringer", "[at]", "unistra", "[dot]", "fr"].join(" ");

  const revealEmail = () => setEmailRevealed(true);
  const openEmail = () => {
    setEmailRevealed(true);
    window.location.href = `mailto:${emailAddress()}`;
  };

  return (
    <div>
      <Title>Jean-Romain Luttringer - Academic Portfolio</Title>

      <header class="profile">
        <img
          src="/images/jro-pic.jpg"
          alt="Jean-Romain Luttringer"
          class="profile-photo"
          width="270"
          height="270"
        />
        <div>
          <h1>Jean-Romain Luttringer</h1>
          <p class="profile-role">Assistant Professor at the University of Strasbourg</p>
          <p class="profile-affiliation">IUT Robert Schuman, CS Department</p>
          <p class="profile-affiliation">ICube Laboratory, Network Research Group</p>
          <div class="profile-contact">
            <button type="button" class="button button-primary" onClick={openEmail}>
              Email me
            </button>
            <Show
              when={emailRevealed()}
              fallback={
                <button type="button" class="button" onClick={revealEmail}>
                  Show address
                </button>
              }
            >
              <p class="contact-address" aria-label="Email address">
                {obfuscatedEmail()}
              </p>
            </Show>
          </div>
        </div>
      </header>

      <section class="row home-row">
        <h2>About</h2>
        <p class="biography">
          I hold a <strong>Ph.D. in Computer Networks</strong> and work as an <strong>Assistant Professor</strong> at the University of Strasbourg,
          in the <strong>Network Research Group</strong> of the ICube laboratory. My work focuses on <strong>routing and network discovery</strong>,
          from inter-domain routing to intra-domain traffic engineering and Internet topology discovery. My courses cover computer networks,
          routing protocols, software development, CI/CD, and network programming.
        </p>
      </section>

      <section class="row home-row">
        <h2>Interests</h2>
        <ul class="interests">
          <li>Routing & Path computation</li>
          <li>Programmable Networks</li>
          <li>Network measurements/discovery</li>
        </ul>
      </section>

      <section class="row home-row">
        <h2>Education</h2>
        <div class="education">
          <div>
            <h3>PhD in Computer Science</h3>
            <p>University of Strasbourg, 2019-2022</p>
          </div>
          <div>
            <h3>MSc in Computer Networks and Embedded Systems</h3>
            <p>University of Strasbourg, 2019, with high honors</p>
          </div>
          <div>
            <h3>BSc in Mathematics and Computer Science</h3>
            <p>University of Strasbourg, 2017, with honors</p>
          </div>
        </div>
      </section>

      <section class="row home-row">
        <h2>What colleagues say</h2>
        <div class="reviews">
          <figure>
            <blockquote>“Sometimes has intuitions that can sometimes prove useful”</blockquote>
            <figcaption>Very esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“Almost as competent as he is funny”</blockquote>
            <figcaption>Esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“Just shy of being interesting”</blockquote>
            <figcaption>Very esteemed colleague</figcaption>
          </figure>
          <figure>
            <blockquote>“You’re the only one working around here”</blockquote>
            <figcaption>W. (context irrelevant)</figcaption>
          </figure>
          <figure>
            <blockquote>“You’re the best colleague-type human in the entire universe”</blockquote>
            <figcaption>W. (he’s a fan)</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
