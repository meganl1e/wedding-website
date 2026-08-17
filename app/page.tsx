"use client";

import { useEffect, useRef, useState } from "react";

const details = [
  ["Ceremony", "TBD"],
  ["Dinner", "TBD"],
  ["After", "TBD"],
] as const;

const faqs = [
  ["When is it?", "Date coming soon."],
  ["Where should I stay?", "San Francisco recommendations are on the way."],
  ["What should I wear?", "Dress code: TBD."],
] as const;

function Creed({ resting = false }: { resting?: boolean }) {
  return (
    <svg
      className={resting ? "creed creed--resting" : "creed"}
      viewBox="0 0 220 180"
      role="img"
      aria-label={resting ? "Creed the Shiba Inu taking a nap" : "Creed the Shiba Inu"}
    >
      <g className="creed-tail">
        <path d="M167 102c34-5 43-36 21-43-18-6-31 13-20 27 7 9 21 3 18-7" />
      </g>
      <path className="fur" d="M62 84C68 54 94 38 126 43c28 4 47 25 45 57-2 35-22 53-60 53-39 0-57-28-49-69Z" />
      <path className="cream" d="M80 104c10-19 42-22 60-5 10 10 7 33-6 44-14 12-40 9-52-5-9-11-10-22-2-34Z" />
      <path className="fur" d="M72 61 83 22l28 28M123 46l30-25 5 43" />
      <path className="ear" d="m82 48 4-15 12 13M139 45l12-13 1 18" />
      <circle className="ink" cx="99" cy="77" r="4" />
      <circle className="ink" cx="136" cy="75" r="4" />
      <path className="ink-fill" d="M117 89c7 0 10 4 5 9-4 4-9 4-13 0-5-5 0-9 8-9Z" />
      <path className="line" d="M116 99c0 10-10 13-17 8m17-8c1 10 11 12 18 6" />
      <path className="fur" d="M80 143v26M144 143v26" />
      <path className="line" d="M67 169h25m40 0h25" />
    </svg>
  );
}

function Envelope({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  return (
    <div className={`envelope-scene ${open ? "is-open" : ""}`}>
      <div className="invitation-card" aria-hidden={!open}>
        <p className="eyebrow">San Francisco · Date TBD</p>
        <h1>Megan <span>&</span> Mackenzie</h1>
        <p>We&apos;re getting married.</p>
      </div>
      <div className="envelope" aria-hidden="true">
        <div className="envelope-back" />
        <div className="envelope-flap" />
        <div className="envelope-front" />
      </div>
      <button className="wax-seal" onClick={onOpen} aria-expanded={open}>
        <span>M + M</span>
        <small>{open ? "Opened" : "Open the invitation"}</small>
      </button>
    </div>
  );
}

function GalleryTile({ index }: { index: number }) {
  return (
    <div className={`gallery-tile gallery-tile--${index + 1}`} role="img" aria-label={`Photo placeholder ${index + 1}`}>
      <span>photo {String(index + 1).padStart(2, "0")}</span>
    </div>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const cityRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(1, window.scrollY / height) : 0);
      const city = cityRef.current;
      if (city) {
        const box = city.getBoundingClientRect();
        const travel = Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - window.innerHeight)));
        city.style.setProperty("--city-progress", String(travel));
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("in-view")),
      { threshold: 0.16 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <div className="progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      <nav aria-label="Primary navigation">
        <a className="wordmark" href="#top">M + M</a>
        <div>
          <a href="#details">Details</a>
          <a href="#sf">SF</a>
          <a href="#faq">FAQ</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <p className="corner-note">A small note from us</p>
        <Envelope open={open} onOpen={() => setOpen(true)} />
        <a className={`scroll-cue ${open ? "is-visible" : ""}`} href="#hello">Scroll to continue <span>↓</span></a>
      </section>

      <div className="story-line" aria-hidden="true" />

      <section className="intro content-section" id="hello" data-reveal>
        <p className="section-number">01</p>
        <div>
          <h2>We&apos;re getting married.</h2>
          <p>Details are still coming together. The important part is you&apos;re invited.</p>
        </div>
        <div className="creed-peek">
          <Creed />
          <p>Creed is supervising.</p>
        </div>
      </section>

      <section className="details content-section" id="details" data-reveal>
        <p className="section-number">02</p>
        <div className="section-heading">
          <p className="eyebrow">The plan</p>
          <h2>Save some room.</h2>
        </div>
        <div className="detail-grid">
          {details.map(([label, value]) => (
            <article key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          ))}
        </div>
        <div className="mini-details">
          <p><span>Dress code</span> TBD</p>
          <p><span>Wedding party</span> The crew · Coming soon</p>
          <p><span>Registry</span> Later.</p>
        </div>
      </section>

      <section className="city-story" id="sf" ref={cityRef}>
        <div className="city-sticky">
          <div className="fog fog--one" />
          <div className="fog fog--two" />
          <div className="sun" />
          <div className="bridge" aria-hidden="true"><i /><i /><span /></div>
          <div className="hills hills--back" />
          <div className="hills hills--front" />
          <div className="cable-car" aria-hidden="true"><span>SF</span></div>
          <div className="creed-traveler"><Creed /></div>
          <div className="city-copy">
            <p className="eyebrow">San Francisco</p>
            <h2>Meet us by the bay.</h2>
            <p>Travel and stay recommendations coming soon.</p>
          </div>
          <p className="mile-marker">Creed&apos;s route: very scenic</p>
        </div>
      </section>

      <section className="gallery content-section" id="gallery" data-reveal>
        <p className="section-number">03</p>
        <div className="section-heading">
          <p className="eyebrow">Us, eventually</p>
          <h2>Photos go here.</h2>
        </div>
        <div className="gallery-grid">{Array.from({ length: 6 }, (_, index) => <GalleryTile key={index} index={index} />)}</div>
      </section>

      <section className="faq content-section" id="faq" data-reveal>
        <p className="section-number">04</p>
        <div className="section-heading">
          <p className="eyebrow">Useful things</p>
          <h2>Questions, mostly answered later.</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<span>+</span></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rsvp content-section" id="rsvp" data-reveal>
        <p className="eyebrow">RSVP</p>
        <h2>Not quite yet.</h2>
        <p>We&apos;ll open this up when the details are set.</p>
        <button type="button" disabled>Coming soon</button>
      </section>

      <footer>
        <div>
          <p className="eyebrow">Megan & Mackenzie</p>
          <h2>More soon.</h2>
          <p>San Francisco · Date TBD</p>
        </div>
        <Creed resting />
      </footer>
    </main>
  );
}
