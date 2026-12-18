import { GoldBand } from '../sections/Hero.jsx';
import AppPreview from '../components/AppPreview.jsx';
import QuickCard from '../components/QuickCard.jsx';
import Stores from '../components/Stores.jsx';
import { Icon, SectionHead } from '../components/ui.jsx';
import { useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/pages/About.module.css';

/* Same order, icons and titles as the sticky bar at the bottom of the screen; each text moved with its card. */
const BAND = [
  ['sticky-sell-deep', 'Sell Old Gold', "No pressure to sell. Take your time, ask anything you like, and walk out any time if the offer isn't right for you."],
  ['sticky-home-deep', 'Doorstep Pickup', 'Your gold is weighed right in front of you, so you can see the exact weight before any price is discussed.'],
  ['sticky-scale-deep', 'Value for Gold', 'The value is explained upfront, with the rate, purity and any deductions to show how your offer is worked out'],
];

const MOBILE_CARDS = [
  ['sticky-sell-deep', 'Sell Old Gold', 'No pressure to sell. Take your time and walk out any time.'],
  ['sticky-home-deep', 'Doorstep Pickup', 'Your gold is weighed in front of you before any price is discussed.'],
  ['sticky-scale-deep', 'Value for Gold', 'The rate, purity and any deductions are explained clearly upfront.'],
];

const STATS = [['11+', 'Years of trust'], ['3000+', 'Happy customers'], ['3000+', 'Happy customers'], ['3+', 'Branches']];

export default function About() {
  const t = useT();
  const isMobile = useIsMobile();
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.photo}>
          <img src={asset('about-hero.webp')} alt={t('Customers having their gold assessed at an ART Gold showroom')} />
        </div>
        <div className={styles.copy}>
          <p className="eyebrow"><T>About ART Gold</T></p>
          <h1><T>Eleven years of weighing gold honestly</T></h1>
          <p><T>ART Gold began in Trichy with one idea: selling gold should feel as safe as buying it. Today we serve customers from three branches in Tamil Nadu.</T></p>
        </div>
        {isMobile && (
          <ul className={styles.cards}>
            {MOBILE_CARDS.map(([icon, title, text]) => (
              <li key={title} className="card">
                <span className="tile tile-tint"><Icon name={icon} size={24} /></span>
                <div><h3><T>{title}</T></h3><p><T>{text}</T></p></div>
              </li>
            ))}
          </ul>
        )}
      </section>
      {isMobile ? (
        <QuickCard />
      ) : (
        <GoldBand items={BAND} className={styles.band} />
      )}
      <section className={styles.impact}>
        <SectionHead eyebrow="Our impact" title="The Numbers Speak for Themselves">
          A track record built on honesty, accuracy, and customer satisfaction.
        </SectionHead>
        <dl>
          {STATS.map(([number, label], index) => (
            <div key={index}><dt><T>{label}</T></dt><dd>{number}</dd></div>
          ))}
        </dl>
      </section>
      <Stores />
      <AppPreview variant="features" />
    </div>
  );
}
