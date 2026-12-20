import { useState } from "react";
import "./Home.css";

const JOIN_URL = "https://app.householdstudio.com/?mode=join";
const SIGN_IN_URL = "https://app.householdstudio.com/?mode=signin";
const FOUNDING_URL = "https://app.householdstudio.com/founding-100";
const PRIVACY_URL = "https://app.householdstudio.com/privacy";
const TRUST_URL = "https://app.householdstudio.com/trust";
const CONTACT_EMAIL = "hello@householdstudio.com";

function HouseholdWordmark({ inverse = false, className = "" }) {
  return (
    <span className={`household-wordmark ${inverse ? "is-inverse" : ""} ${className}`.trim()}>
      <img className="household-wordmark-mark" src="/images/household-logo.png" alt="" aria-hidden="true" />
      <span className="household-wordmark-name">household<sup>™</sup></span>
    </span>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <HouseholdWordmark inverse />
          <p className="footer-tagline">One calm place for the people who depend on one another.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="/#how-it-works">How it works</a>
          <a href="/our-story">Our Story</a>
          <a href={PRIVACY_URL}>Privacy Policy</a>
          <a href={TRUST_URL}>Trust Center</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
        </nav>
        <div className="footer-meta">
          <span>© 2026 Household</span>
          <a href="https://thepierpointgroup.com/" target="_blank" rel="noreferrer">A Pierpoint Group LLC product</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <header className="site-header">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="household home"><HouseholdWordmark /></a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#how-it-works">How it works</a>
            <a href="/our-story">Our Story</a>
          </nav>
          <a className="sign-in desktop-sign-in" href={SIGN_IN_URL}>Sign in</a>
          <button
            className={`mobile-menu-button ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {!menuOpen ? <span className="menu-symbol" aria-hidden="true"><span></span><span></span></span> : <span className="menu-close">×</span>}
          </button>
        </div>
      </header>
      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-brand"><HouseholdWordmark inverse /></div>
          <nav className="mobile-menu-links" aria-label="Mobile">
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="/our-story" onClick={() => setMenuOpen(false)}>Our Story</a>
          </nav>
          <a className="mobile-enter" href={SIGN_IN_URL} onClick={() => setMenuOpen(false)}>Sign in</a>
          <p className="mobile-menu-signature">20 seconds. Clarity. Back to life.</p>
        </div>
      </div>

      <section className="hero">
        <div className="hero-inner hero-layout">
          <div className="hero-content">
            <p className="eyebrow">For families who care for one another</p>
            <h1>Your household is more than a calendar.</h1>
            <p className="hero-copy">
              One calm place to see what your household needs, who handles it, and what’s next.
              Built for families caring for each other, including aging parents.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={JOIN_URL}>Try Household free</a>
              <p className="hero-secondary">
                Helping shape the first 100 households? <a href={FOUNDING_URL}>Join the Founding 100</a>
              </p>
              <p className="hero-secondary hero-beta-note">
                The iPhone app is now in private TestFlight for Founding 100 families.
              </p>
            </div>
          </div>
          <figure className="hero-photo">
            <img
              src="/images/household-hero-vero.jpg"
              alt="A multigenerational family spending the day together in Vero Beach, Florida."
              width="1200"
              height="900"
            />
          </figure>
        </div>
      </section>

      <section className="how-it-works" id="how-it-works">
        <div className="section-inner">
          <div className="section-heading">
            <p className="eyebrow">How it works</p>
            <h2>See the everyday moments<br /><em>that keep a household running.</em></h2>
            <p className="section-lead">
              Household keeps people, responsibilities, money, documents, and care in one shared picture,
              so the next step is easier to see.
            </p>
          </div>

          <div className="moment-list">
            <article className="moment">
              <div className="moment-copy">
                <span>01</span>
                <h3>An upcoming bill, and who’s covering it</h3>
                <p>
                  See what’s due next, like rent on August 1, without digging through email, a spreadsheet,
                  or a group text.
                </p>
              </div>
              <figure className="product-crop">
                <img
                  src="/images/product/next-rent.webp"
                  alt="Household Family Picture showing What’s next: Rent, $2,997, due August 1."
                  width="894"
                  height="780"
                />
                <figcaption>What’s next: rent is due August 1, with the amount in one place.</figcaption>
              </figure>
            </article>

            <article className="moment">
              <div className="moment-copy">
                <span>02</span>
                <h3>Grandma’s medication list and check-ins</h3>
                <p>
                  Keep care details with the people they belong to, so a refill, appointment, or check-in
                  is visible to whoever is helping that day.
                </p>
              </div>
              <figure className="product-crop">
                <img
                  src="/images/product/family-picture-status.webp"
                  alt="Household Family Picture greeting that says everything is covered and nothing else needs attention right now."
                  width="894"
                  height="860"
                />
                <figcaption>Family Picture shows whether anything needs attention right now.</figcaption>
              </figure>
            </article>

            <article className="moment">
              <div className="moment-copy">
                <span>03</span>
                <h3>Where the insurance document lives</h3>
                <p>
                  When a spouse needs the policy, the card, or the renewal date, Household is the shared
                  place to look instead of asking around.
                </p>
              </div>
              <figure className="product-crop product-crop--wide">
                <picture>
                  <source media="(max-width: 800px)" srcSet="/images/product/your-picture-mobile.webp" />
                  <img
                    src="/images/product/your-picture-cards.webp"
                    alt="Household Your picture cards showing what changed, what’s next, and what’s free after known obligations."
                    width="1400"
                    height="440"
                  />
                </picture>
                <figcaption>Your picture keeps what changed, what’s next, and what’s free in view.</figcaption>
              </figure>
            </article>
          </div>
        </div>
      </section>

      <section className="example-section" id="example">
        <div className="section-inner example-layout">
          <div className="example-copy">
            <p className="eyebrow">A concrete example</p>
            <h2>Tuesday morning,<br /><em>before the day fills up.</em></h2>
            <p>
              Kenny opens Household and sees the family picture in a few seconds: known obligations are
              covered, rent is the next dated item, and nothing else needs attention right now.
            </p>
            <p>
              That is the job. Not another inbox. A calm answer to what the household needs, who it
              involves, and what can wait.
            </p>
          </div>
          <figure className="product-crop product-crop--proof">
            <picture>
              <source media="(max-width: 800px)" srcSet="/images/product/family-picture-mobile.webp" />
              <img
                src="/images/product/family-picture-desktop.webp"
                alt="Household Family Picture dashboard for George Household, showing that everything is covered and rent is next."
                width="1400"
                height="976"
              />
            </picture>
            <figcaption>Family Picture: everything is covered, and rent is what’s next.</figcaption>
          </figure>
        </div>
      </section>

      <section className="trust-section" id="trust">
        <div className="section-inner trust-layout">
          <div>
            <p className="eyebrow">Trust</p>
            <h2>Your household should feel<br /><em>private by default.</em></h2>
            <p className="people-promise">
              People are not seats. Adding more people to your household, like Grandma, never comes
              with a price tag or a per-seat fee.
            </p>
          </div>
          <div className="trust-points">
            <article className="trust-point">
              <span>01</span>
              <div>
                <h3>Your household is yours.</h3>
                <p>The information you keep in Household belongs to your household, not to advertisers or a public profile.</p>
              </div>
            </article>
            <article className="trust-point">
              <span>02</span>
              <div>
                <h3>Access follows relationships.</h3>
                <p>You decide who can see shared details, based on how people actually care for one another.</p>
              </div>
            </article>
            <article className="trust-point">
              <span>03</span>
              <div>
                <h3>Useful, then quiet.</h3>
                <p>Household is meant to show what needs attention, then get out of the way so you can get back to life.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="closing-cta" id="join">
        <div className="closing-inner">
          <p className="eyebrow">Start with your household</p>
          <h2>See what needs attention,<br /><em>then get back to life.</em></h2>
          <a className="primary-button" href={JOIN_URL}>Try Household free</a>
          <p className="join-note">
            What happens when you join: create your account, add your household, and see what needs attention.
          </p>
          <p className="hero-secondary">
            Want to help shape the product from the beginning? <a href={FOUNDING_URL}>Join the Founding 100</a>
          </p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}

export default App;
