import { Link } from 'react-router-dom';
import { Icon, SectionHead } from '../components/ui.jsx';
import { asset, PHONE, PHONE_HREF } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/Services.module.css';

const SERVICES = [
  ['service-1', 'svc-home', 'Doorstep Collection', 'Request Home Visit', '/home-visit'],
  ['service-2', 'svc-home', 'Doorstep Collection', 'Request Home Visit', '/home-visit'],
  ['service-1', 'scan', 'Gold Valuation', 'Estimate Value', '/#estimator'],
  ['service-1', 'store', 'Visit Our Stores', 'Find Store', '/#stores'],
];

const SHORTCUTS = [
  ['svc-home', 'Request a Home Visit', '/home-visit'],
  ['calc', 'Calculate Value', '/#estimator'],
  ['store', 'Find Store', '/#stores'],
  ['c-phone', PHONE, PHONE_HREF],
];

export default function Services() {
  const t = useT();
  return (
    <>
      <section className={styles.services}>
        <SectionHead eyebrow="Services" title="Gold Selling Solutions, Built Around You.">
          Sell at our branch or from your doorstep, with fair prices and instant payment.
        </SectionHead>
        {SERVICES.map(([image, icon, title, action, to], index) => (
          <Link key={index} to={to} className={styles.service} style={{ backgroundImage: `linear-gradient(0deg, #c39a4a, transparent 65%), url(${asset(`${image}.webp`)})` }}>
            <span className="tile tile-white">
              <Icon name={icon} size={18} />
            </span>
            <strong><T>{title}</T></strong>
            <span className={styles.action}><T>{action}</T><Icon name={index < 2 ? 'svc-arrow' : 'svc-arrow2'} size={18} /></span>
          </Link>
        ))}
      </section>
      <nav className={styles.shortcuts} aria-label={t('Shortcuts')}>
        {SHORTCUTS.map(([icon, label, to]) => {
          const content = (
            <>
              <span className="tile tile-white">
                <Icon name={icon} size={22} />
              </span>
              <T>{label}</T>
            </>
          );
          return to.startsWith('tel:') ? <a key={label} href={to}>{content}</a> : <Link key={label} to={to}>{content}</Link>;
        })}
      </nav>
    </>
  );
}
