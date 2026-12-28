import { Title } from "@solidjs/meta";
import "./activities.css";


export default function Activities() {
  return (
    <div>
      <Title>Other Activities - Jean-Romain Luttringer</Title>
      <header class="page-heading">
        <h1>Other Activities</h1>
        <p class="page-summary">
          Community organization, academic service, and peer-review activities.
        </p>
      </header>
      
      <div>
        <section class="section">
          <h2>Conference Organization</h2>
          <div>
            <article class="row">
              <div class="row-label">2026</div>
              <div class="row-main">
                <h3>Algotel/Cores 2026</h3>
                <p>Co-coordinator of the Shadow PC.</p>
              </div>
            </article>

            <article class="row">
              <div class="row-label">2022</div>
              <div class="row-main">
                <h3>IMC 2022 Conference</h3>
                <p>International conference on Internet measurements. On-site organization and poster design.</p>
              </div>
            </article>
            
            <article class="row">
              <div class="row-label">2021</div>
              <div class="row-main">
                <h3>RESCOM 2021 Autumn School</h3>
                <p>Autumn school on reproducibility. On-site support.</p>
              </div>
            </article>
            
            <article class="row">
              <div class="row-label">2021</div>
              <div class="row-main">
                <h3>OPODIS 2021</h3>
                <p>International conference on distributed systems. On-site support.</p>
              </div>
            </article>
          </div>
        </section>
        
        <section class="section">
          <h2>Academic Service</h2>
          <div>
            <article class="row">
              <div class="row-label">2021-2022</div>
              <div class="row-main">
                <h3>Network Team PhD Students Representative</h3>
                <p>Liaison between PhD students and laboratory management during council meetings.</p>
              </div>
            </article>
          </div>
        </section>
        
        <section class="section">
          <h2>Reviews & Scientific Contributions</h2>
          <div>
            <article class="row">
              <div class="row-label">2025</div>
              <div class="row-main">
                <h3>Member of TPC for Algotel/Cores 2025</h3>
              </div>
            </article>

            <article class="row">
              <div class="row-label"></div>
              <div class="row-main">
                <h3>Occasional reviewer for</h3>
                <ul class="journal-list">
                  <li>IEEE Communication Letters</li>
                  <li>IEEE TNSM</li>
                  <li>IEEE TSAE</li>
                  <li>Computer Communications</li>
                  <li>IEEE TOIT</li>
                  <li>IEEE/ACM ToN</li>
                </ul>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}