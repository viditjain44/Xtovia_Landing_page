import { useEffect, useState } from 'react';
import Confetti from './Confetti.jsx';
import {
  REDIRECT_URL,
  REDIRECT_SECONDS,
  CASHBACK_AMOUNT,
  VALIDITY_DATE,
  TERMS_URL,
} from './config.js';

const STEPS = [
  { title: 'Shop', body: 'Add the full-size Hair Revival System to your cart.' },
  { title: 'Log in', body: 'Use the same mobile number or email as your trial order.' },
  { title: 'Redeem', body: `Apply your ₹${CASHBACK_AMOUNT} points at checkout. Get ₹${CASHBACK_AMOUNT} off!` },
];

const DESKTOP_QUERY = '(min-width: 900px)';

function useIsDesktop() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches
  );
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => setDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return desktop;
}

// Counts down, then replaces this page with the full-size kit page in the
// same tab. replace() keeps the landing page out of the back-button history.
function useAutoRedirect(seconds, url) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!seconds) return undefined;
    const id = setInterval(() => {
      setElapsed((e) => {
        const next = e + 1;
        if (next >= seconds) {
          clearInterval(id);
          window.location.replace(url);
        }
        return Math.min(next, seconds);
      });
    }, 1000);
    return () => clearInterval(id);
  }, [seconds, url]);
  return seconds ? elapsed / seconds : 0;
}

export default function App() {
  const desktop = useIsDesktop();
  const progress = useAutoRedirect(REDIRECT_SECONDS, REDIRECT_URL);

  return (
    <main className="page">
      <section className="hero" aria-label="Cashback">
        <div className="hero-ring hero-ring--a" aria-hidden="true" />
        <div className="hero-ring hero-ring--b" aria-hidden="true" />

        <div className="hero-inner">
          <div className="pill">
            <GiftIcon />
            100% cashback unlocked
          </div>

          <h1 className="headline">
            <span className="headline-top">Your trial kit is</span>
            <span className="headline-free">free.</span>
          </h1>

          <div className="ticket-area">
            <Confetti desktop={desktop} />
            <div className="ticket">
              <div className="ticket-top">
                <img className="ticket-logo" src="/xtovia-logo.png" alt="Xtovia" />
                <div className="ticket-amount">₹{CASHBACK_AMOUNT}</div>
                <div className="ticket-sub">added to your wallet as points.</div>
              </div>
              <div className="ticket-divider" aria-hidden="true">
                <span className="notch notch--left" />
                <span className="notch notch--right" />
              </div>
              <div className="ticket-bottom">
                Redeem it against your
                <br />
                full size kit purchase.
              </div>
            </div>
          </div>

          {/* A normal link: opens the full-size kit page in the same tab. */}
          <a className="cta" href={REDIRECT_URL}>
            <span
              className="cta-fill"
              aria-hidden="true"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
            <span className="cta-label">
              Shop now. Use ₹{CASHBACK_AMOUNT}
              <ArrowIcon />
            </span>
          </a>
        </div>
      </section>

      <section className="redeem" aria-label="How to redeem">
        <div className="redeem-inner">
          <div className="redeem-head">
            <h2>How to redeem</h2>
            <span className="redeem-rule" aria-hidden="true" />
          </div>
          <ol className="steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-num">{i + 1}</span>
                <div>
                  <div className="step-title">{s.title}</div>
                  <div className="step-body">{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
       
        </div>
      </section>
    </main>
  );
}

function GiftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="8" width="18" height="4" rx="1" />
      <path d="M12 8v13" />
      <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
      <path d="M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}
