import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button, Icon, Scale } from '../components/ui.jsx';
import CallbackForm from '../components/CallbackForm.jsx';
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

function MobileHero({ requestVisit, requestCallback }) {
  return (
    <section className={styles.mobile}>
      <p className="eyebrow">ART Gold &amp; Jewellery</p>
      <h1><T>Sell Your Gold. We Come to Your Doorstep.</T></h1>
      <p className={styles.mobileText}><T>Turn your old gold into value without leaving home. Request a doorstep visit and let our team guide you through a clear, convenient gold-selling process.</T></p>
      <Button icon="home-gold" className="btn-block" onClick={requestVisit}><T>Request a Home Visit</T></Button>
      <Button variant="ghost" className="btn-block" onClick={requestCallback}><T>Estimate Gold Value</T></Button>
      <Link className={styles.mobileLink} to="/#how"><T>Explore How It Works</T> <Icon name="arrow-gold" size={18} /></Link>
      <ul className={styles.trust}>
        <li><Icon name="m-home" size={18} /><T>Doorstep Convenience</T></li>
        <li><Icon name="m-scan" size={18} /><T>Gold Assessment</T></li>
        <li><Icon name="m-check" size={18} /><T>Transparent Process</T></li>
      </ul>
      <CallbackForm className={styles.callback} />
    </section>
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

function DesktopHero({ requestVisit, requestCallback }) {
  const t = useT();
  return (
    <section>
      <div className={styles.hero}>
        <Scale width={1440} height={820} trim={heroTrim}>
          <div className={styles.emblem}>
            <span className={styles.ring} />
            <span className={styles.core} />
          </div>
          <div className={styles.copy}>
            <p className="eyebrow"><T>Gold for cash</T></p>
            <h1><T>{'Sell Your Gold. We Come to Your '}</T><em><T>Doorstep.</T></em></h1>
            <p><T>Turn your old gold into value without leaving home. Request a doorstep visit and let our team guide you through a clear, convenient gold-selling process.</T></p>
            <div className={styles.actions}>
              <Button icon="home-gold" onClick={requestVisit}><T>Request a Home Visit</T></Button>
              <Button variant="ghost" onClick={requestCallback}><T>Estimate Gold Value</T></Button>
            </div>
          </div>
          <Arc />
          <img className={styles.ellipse} src={asset('hero-ellipse.svg')} alt="" />
          <img className={styles.person} src={asset('hero-person.webp')} alt={t('ART Gold advisor')} />
          {CHIPS.map(([icon, label, left, top, className]) => (
            <div key={label} className={`${styles.chip} ${className}`} style={{ left, top }}>
              <span className="tile tile-white">
                <Icon name={icon} size={26} />
              </span>
              <T>{label}</T>
            </div>
          ))}
        </Scale>
      </div>
      <GoldBand />
    </section>
  );
}

export default function Hero() {
  const requestVisit = useRequestVisit();
  const [callbackOpen, setCallbackOpen] = useState(false);
  const Layout = useIsMobile() ? MobileHero : DesktopHero;
  return (
    <>
      <Layout requestVisit={requestVisit} requestCallback={() => setCallbackOpen(true)} />
      {callbackOpen && <CallbackModal onClose={() => setCallbackOpen(false)} />}
    </>
  );
}
