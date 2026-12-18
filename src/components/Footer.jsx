import { Link, useLocation } from 'react-router-dom';
import { Button, Emblem, Icon } from './ui.jsx';
import { useRequestVisit } from '../App.jsx';
import { useIsMobile } from '../hooks.js';
import { EMAIL, HOURS, PHONE, PHONE_HREF, PHONE_LOGO, whatsappUrl } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/components/Footer.module.css';

const COLUMNS = [
  ['Quick Links', [['Home', '/'], ['How It Works', '/#how'], ['Gold Calculator', '/#estimator'], ['Our Stores', '/#stores'], ['Contact', '/contact']]],
  ['Services', [['Doorstep Gold Collection', 'visit'], ['Sell Old Gold', '/#how'], ['Gold Valuation', '/#estimator'], ['Pledged Gold Enquiry', '/contact']]],
  ['Contact', [[PHONE, PHONE_HREF], [EMAIL, `mailto:${EMAIL}`], ['Trichy · Gingee · Kulithalai', '/#stores'], [HOURS]]],
];

export default function Footer() {
  const t = useT();
  const requestVisit = useRequestVisit();
  const { pathname } = useLocation();
  const isMobile = useIsMobile();

  return (
    <div className={styles.closing} data-page={pathname}>
      <section className={styles.cta}>
        <p className="eyebrow"><T>Get started</T></p>
        <h2><T>Ready to turn your gold into money?</T></h2>
        <p className={styles.ctaText}><T>Request a home visit or message us on WhatsApp. We confirm every visit with you first.</T></p>
        {/* No icon on the first button: the dark house icon disappeared on navy and pushed the text off centre */}
        <div className={styles.ctaActions}>
          <Button variant="navy" onClick={requestVisit}><T>Request a Home Visit</T></Button>
          <Button variant="dark-outline" icon="wa-dark" href={whatsappUrl()}><T>WhatsApp</T></Button>
        </div>
      </section>
      <footer className={styles.footer}>
        <div className={styles.about}>
          <div className="brand">
            <Emblem size={isMobile ? PHONE_LOGO : 72} /> {/* same sizes as the header logo */}
            <span>
              <strong>ART GOLD EXCHANGE</strong>
              <small>GOLD FOR CASH</small>
            </span>
          </div>
          <p><T>ART Gold &amp; Jewellery offers a convenient way to explore gold selling and doorstep collection services.</T></p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Icon name="insta" /></a>
            <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label={t('WhatsApp')}><Icon name="wa-gold" /></a>
            <a href={`mailto:${EMAIL}`} aria-label={t('Email')}><Icon name="mail-gold" /></a>
          </div>
        </div>
        <div className={styles.columns}>
          {COLUMNS.map(([title, links]) => (
            <div key={title}>
              <p className="eyebrow"><T>{title}</T></p>
              <ul>
                {links.map(([label, to]) => (
                  <li key={label}>
                    {!to ? <span><T>{label}</T></span> : to === 'visit' ? <button type="button" onClick={requestVisit}><T>{label}</T></button> : to.startsWith('/') ? <Link to={to}><T>{label}</T></Link> : <a href={to}><T>{label}</T></a>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <p><T>© 2026 ART Gold &amp; Jewellery. All rights reserved.</T></p>
          <p className={styles.legal}>
            <span><T>Privacy Policy</T></span>
            <span><T>Terms and Conditions</T></span>
            <span><T>Gold Valuation Disclaimer</T></span>
          </p>
        </div>
      </footer>
    </div>
  );
}
