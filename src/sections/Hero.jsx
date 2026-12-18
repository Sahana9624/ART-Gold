import { useState } from 'react';
import { Button, Icon, Scale } from '../components/ui.jsx';
import CallbackModal from '../components/CallbackModal.jsx';
import { useRequestVisit } from '../App.jsx';
import { useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/Hero.module.css';

const CHIPS = [
  ['chip-scan', 'Gold Valuation', 928, 132, styles.chipB],
  ['chip-home', 'Doorstep Collection', 691, 301, styles.chipA],
  ['chip-ring', 'Sell Old Gold', 1136, 300, styles.chipC],
];

const TRUST = [
  ['trust-scan', 'Honest Scale', 'Your gold is weighed right in front of you, so you can see the exact weight before any price is discussed.'],
  ['trust-rupee', 'Clear Price', 'The value is explained upfront, with the rate, purity and any deductions to show how your offer is worked out'],
  ['trust-user', 'Respect', "No pressure to sell. Take your time, ask anything you like, and walk out any time if the offer isn't right for you."],
];

/* The design puts the hero text 185px from the top. On shorter or zoomed-in screens that pushes the buttons
   under the sticky bar, so the space above the text follows the window height (56-150px on screen), and
   the whole composition moves up together by cropping the empty top of the design. */
const COPY_TOP = 185; // eyebrow top in the 1440x820 canvas
const COPY_HEIGHT = 380; // eyebrow to the bottom of the buttons
const HEADER_HEIGHT = 97;
const STICKY_BAR_SPACE = 110;
const MAX_TRIM = 130; // keeps the top chip inside the hero

function heroTrim(scale, viewportHeight) {
  const room = viewportHeight - HEADER_HEIGHT - STICKY_BAR_SPACE - COPY_HEIGHT * scale;
  const gap = Math.min(150, Math.max(56, room / 2));
  return Math.min(MAX_TRIM, Math.max(0, COPY_TOP - gap / scale));
}

export function GoldBand({ items = TRUST, className = '' }) {
  return (
    <div className={`${styles.band} ${className}`}>
      {items.map(([icon, title, text]) => (
        <div key={title}>
          <span className="tile tile-tint">
            <Icon name={icon} size={24} />
          </span>
          <h3><T>{title}</T></h3>
          <p><T>{text}</T></p>
        </div>
      ))}
    </div>
  );
}

/* Inline rather than an <img> so the line can draw itself; same path and gradient as the design. */
function Arc() {
  return (
    <svg className={styles.arc} viewBox="0 0 611.5 223.12" fill="none" aria-hidden="true">
      <path pathLength="1" stroke="url(#hero-arc)" strokeWidth="5.29" d="M2.39627 191.942C29.9487 132.856 74.4915 83.3253 130.333 49.6792C186.175 16.0332 250.78 -0.200446 315.893 3.05247C381.007 6.30539 443.672 28.8972 495.882 67.9412C548.093 106.985 587.477 160.709 609.003 222.247" />
      <linearGradient id="hero-arc" x1="390.249" y1="-142.512" x2="347.319" y2="163.752" gradientUnits="userSpaceOnUse">
        <stop stopColor="#C39A4A" />
        <stop offset="1" stopColor="#0A1428" />
      </linearGradient>
    </svg>
  );
}

/* The three gradient cards. Desktop places them on the design canvas; phones size and place them from the screen width
   (see the phone rules in Hero.module.css), so they stay readable and keep clear of each other and the advisor's face. */
function Chips({ onCanvas }) {
  return CHIPS.map(([icon, label, left, top, className]) => (
    <div key={label} className={`${styles.chip} ${className}`} style={onCanvas ? { left, top } : undefined}>
      <span className="tile tile-white">
        <Icon name={icon} size={26} />
      </span>
      <T>{label}</T>
    </div>
  ));
}

/* Everything drawn on the 1440x820 design canvas except the text. On desktop the text sits in the same canvas (passed as children,
   so it keeps its place in the stacking order); on phones it comes first in the normal flow and this art follows below it. */
function Art({ children, person = true, chips = true }) {
  const t = useT();
  return (
    <>
      <div className={styles.emblem}>
        <span className={styles.ring} />
        <span className={styles.core} />
      </div>
      {children}
      <Arc />
      <img className={styles.ellipse} src={asset('hero-ellipse.svg')} alt="" />
      {person && <img className={styles.person} src={asset('hero-person.webp')} alt={t('ART Gold advisor')} />}
      {chips && <Chips onCanvas />}
    </>
  );
}

function Copy({ requestVisit, requestCallback }) {
  return (
    <div className={styles.copy}>
      <p className="eyebrow"><T>Gold for cash</T></p>
      <h1><T>{'Sell Your Gold. We Come to Your '}</T><em><T>Doorstep.</T></em></h1>
      <p><T>Turn your old gold into value without leaving home. Request a doorstep visit and let our team guide you through a clear, convenient gold-selling process.</T></p>
      <div className={styles.actions}>
        <Button icon="home-gold" onClick={requestVisit}><T>Request a Home Visit</T></Button>
        <Button variant="ghost" onClick={requestCallback}><T>Estimate Gold Value</T></Button>
      </div>
    </div>
  );
}

/* Phones keep the default background art behind a two-column row: advisor photo on the left, cards stacked on the right. */
const PHONE_ART = { left: 685, top: 110, width: 680, height: 674 };

export default function Hero() {
  const t = useT();
  const isMobile = useIsMobile();
  const [callbackOpen, setCallbackOpen] = useState(false);
  const copy = <Copy requestVisit={useRequestVisit()} requestCallback={() => setCallbackOpen(true)} />;
  return (
    <section>
      {isMobile ? (
        <div className={styles.hero}>
          {copy}
          <div className={styles.art}>
            <div className={styles.bg} aria-hidden="true">
              <Scale width={PHONE_ART.width} height={PHONE_ART.height}>
                <div className={styles.canvas} style={{ left: -PHONE_ART.left, top: -PHONE_ART.top }}>
                  <Art person={false} chips={false} />
                </div>
              </Scale>
            </div>
            <img className={styles.person} src={asset('hero-person.webp')} alt={t('ART Gold advisor')} />
            <div className={styles.chips}>
              <Chips />
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.hero}>
          <Scale width={1440} height={820} trim={heroTrim}>
            <Art>{copy}</Art>
          </Scale>
        </div>
      )}
      <GoldBand />
      {callbackOpen && <CallbackModal onClose={() => setCallbackOpen(false)} />}
    </section>
  );
}
