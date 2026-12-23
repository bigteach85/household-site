import { useState } from "react";
import "./Home.css";
import "./OurStory.css";

const JOIN_URL = "https://app.householdstudio.com/?mode=join";
const SIGN_IN_URL = "https://app.householdstudio.com/?mode=signin";
const FOUNDING_URL = "https://app.householdstudio.com/founding-100";
const PRIVACY_URL = "https://app.householdstudio.com/privacy";
const TRUST_URL = "https://app.householdstudio.com/trust";
const CONTACT_EMAIL = "hello@householdstudio.com";

function HouseholdWordmark({ inverse = false }) {
  return (
    <span className={`household-wordmark ${inverse ? "is-inverse" : ""}`.trim()}>
      <img className="household-wordmark-mark" src="/images/household-logo.png" alt="" aria-hidden="true" />
      <span className="household-wordmark-name">household<sup>™</sup></span>
    </span>
  );
}

export default function OurStory() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="our-story-page">
      <header className="site-header">
        <div className="nav-inner">
          <a className="brand" href="/" aria-label="household home"><HouseholdWordmark /></a>
          <nav className="nav-links" aria-label="Primary">
            <a href="/#how-it-works">How it works</a>
            <a href="/caring-for-aging-parents/">Care for parents</a>
            <a href="/our-story">Our Story</a>
            <a href="/news/">News &amp; Updates</a>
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
            <a href="/#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="/caring-for-aging-parents/" onClick={() => setMenuOpen(false)}>Care for parents</a>
            <a href="/our-story" onClick={() => setMenuOpen(false)}>Our Story</a>
            <a href="/news/" onClick={() => setMenuOpen(false)}>News &amp; Updates</a>
          </nav>
          <a className="mobile-enter" href={SIGN_IN_URL} onClick={() => setMenuOpen(false)}>Sign in</a>
          <p className="mobile-menu-signature">20 seconds. Clarity. Back to life.</p>
        </div>
      </div>

      <section className="our-story-hero">
        <p className="our-story-eyebrow">OUR STORY · VERO BEACH, FLORIDA</p>
        <h1>We wanted less time managing life.<br /><em>And more time living it.</em></h1>
        <p className="our-story-lede">We’re a family trying to make everyday life a little easier.</p>
      </section>

      <section className="our-story-origin">
        <div>
          <p className="our-story-eyebrow dark">WHERE IT STARTED</p>
          <h2>Our own life was<br /><em>scattered everywhere.</em></h2>
        </div>
        <div className="our-story-copy">
          <p>Bank accounts. Spreadsheets. Documents. Reminders. Responsibilities. And the people depending on us.</p>
          <p>We didn’t want another system that gave us more to manage. We wanted one calm place that could help us understand what needed attention, take care of it, and get back to our lives.</p>
          <p>Some families can hire someone to carry the administrative weight of household life—to remember what is due, coordinate the right people, and notice problems before they grow. Most families carry that work themselves. Household was created to make intelligent household support accessible to more families, while meeting each family where it is.</p>
          <strong>That became Household.</strong>
        </div>
      </section>

      <section className="our-story-family">
        <figure>
          <img
            src="/images/household-founders-life-together.webp"
            alt="Line drawing of Kenny giving Shannon a piggyback ride on the beach in Vero Beach, Florida."
            width="1536"
            height="1024"
          />
          <figcaption>Kenny &amp; Shannon · Vero Beach, Florida</figcaption>
        </figure>
      </section>

      <section className="our-story-parents">
        <div>
          <p className="our-story-eyebrow">THEN IT BECAME ABOUT OUR PARENTS</p>
          <h2>What happens when<br /><em>your family suddenly needs it?</em></h2>
        </div>
        <div className="our-story-copy inverse">
          <p>As our parents got older, the question became bigger than bills and organization.</p>
          <p>If something happened, would we know what they have, where it is, what needs to happen, and who needs to know?</p>
          <p>That question became part of Care &amp; Prepare, Household’s place for health, care, and preparedness details when a family is looking after someone.</p>
          <p><a style={{ textDecoration: "underline", textUnderlineOffset: 4 }} href="/caring-for-aging-parents/">Explore Household for families caring for aging parents →</a></p>
        </div>
      </section>

      <section className="our-story-estate">
        <div>
          <p className="our-story-eyebrow dark">ONE QUESTION</p>
          <h2>Then I asked my wife.</h2>
        </div>
        <div className="our-story-copy">
          <p>My wife works in estate planning. As I started thinking more seriously about my parents and their future, I asked her:</p>
          <blockquote>“What would the perfect client already have organized before they sat down with an attorney about their estate?”</blockquote>
          <p>What would they know? What documents would they bring? What would make that first conversation easier?</p>
          <p>That conversation became the beginning of Household’s Estate Planning Companion, a guided way to gather the people, documents, and questions a family may want ready before meeting an attorney.</p>
          <p className="our-story-boundary">Not a replacement for an attorney. A way to help families arrive prepared.</p>
        </div>
      </section>

      <section className="our-story-close">
        <p className="our-story-eyebrow">HOW WE KEEP BUILDING</p>
        <h2>Not by asking what else<br />we can put in an app.</h2>
        <p>By asking what would make real family life a little easier.</p>
        <a className="our-story-primary" href={JOIN_URL}>Try Household free</a>
        <p className="our-story-secondary">Helping shape the first 100 households? <a href={FOUNDING_URL}>Join the Founding 100</a></p>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <HouseholdWordmark inverse />
            <p className="footer-tagline">One calm place for the people who depend on one another.</p>
          </div>
          <nav className="footer-links" aria-label="Footer">
            <a href="/#how-it-works">How it works</a>
            <a href="/our-story">Our Story</a>
            <a href="/news/">News &amp; Updates</a>
            <a href="/caring-for-aging-parents/">Caring for aging parents</a>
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
    </main>
  );
}
