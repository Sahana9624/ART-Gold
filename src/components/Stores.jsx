import { Button, Icon, SectionHead } from './ui.jsx';
import { useInView } from '../hooks.js';
import { BRANCHES, PHONE, PHONE_HREF, HOURS } from '../data.js';
import { T } from '../i18n/index.jsx';
import styles from '../styles/components/Stores.module.css';

const directions = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function Stores() {
  const [stageRef, inView] = useInView();
  return (
    <section ref={stageRef} className={`${styles.stores} ${inView ? '' : 'await-view'}`} id="stores">
      <SectionHead eyebrow="Our stores" title="Find ART Gold Near You.">
        Search by city and contact the branch convenient for you.
      </SectionHead>
      <div className={styles.grid}>
        {BRANCHES.map(({ city, tag, address }, index) => (
          <article key={city} className={`${styles.branch} ${index === 0 ? styles.head : ''}`} style={{ '--order': index }}>
            <span className={styles.badge}><T>{tag}</T></span>
            <h3><T>{city}</T></h3>
            <a className={`${styles.line} ${styles.phone}`} href={PHONE_HREF}>
              <Icon name="phone" size={18} />
              {PHONE}
            </a>
            <p className={styles.line}>
              <Icon name="info" size={18} />
              <T hours={HOURS}>{'Business Hours: {hours}'}</T>
            </p>
            <p className={styles.address}><T>{address}</T></p>
            <Button href={PHONE_HREF} icon="home-gold" className="btn-sm btn-block"><T city={city}>{'Call {city}'}</T></Button>
            <Button href={directions(address)} variant="dark-outline" icon="pin" className="btn-sm btn-block"><T>Directions</T></Button>
          </article>
        ))}
      </div>
    </section>
  );
}
