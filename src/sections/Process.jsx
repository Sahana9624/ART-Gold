import { SectionHead } from '../components/ui.jsx';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/Process.module.css';

const STEPS = [
  ['Start your request', 'Open the ART Gold website and select Request a Home Visit.'],
  ['Enter your details', 'Provide your name, mobile number, address and PIN code.'],
  ['Complete KYC verification', 'Once your identity is verified, you can choose a visit slot.'],
  ['Confirm your booking', 'Select an available date and time, then tap Confirm Booking to send your request to the ART Gold team.'],
];

export default function Process() {
  const t = useT();
  return (
    <section className={styles.process}>
      <SectionHead eyebrow="How it works" title="Seamless Gold Selling Process">
        Get the true value of your gold, tested in front of you and paid on the spot.
      </SectionHead>
      <ol>
        {STEPS.map(([title, text], index) => (
          <li key={title} style={{ '--index': index }}>
            <div className={styles.phone}>
              <img src={asset(`phone-${index + 1}.webp`)} alt={t('App screen: {title}', { title })} />
            </div>
            <div>
              <span className={styles.number}>0{index + 1}</span>
              <h3><T>{title}</T></h3>
              <p><T>{text}</T></p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
