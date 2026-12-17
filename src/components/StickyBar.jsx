import { Link } from 'react-router-dom';
import { Icon } from './ui.jsx';
import { useRequestVisit } from '../App.jsx';
import { PHONE, whatsappUrl } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/components/StickyBar.module.css';

export default function StickyBar() {
  const t = useT();
  const requestVisit = useRequestVisit();
  const tile = (icon) => (
    <span className="tile">
      <Icon name={icon} size={26} />
    </span>
  );
  return (
    <aside className={styles.bar} aria-label={t('Quick actions')}>
      <Link to="/contact">{tile('sticky-sell')}<T>Sell Old Gold</T></Link>
      <button type="button" onClick={requestVisit}>{tile('sticky-home')}<T>Doorstep Collection</T></button>
      <Link to="/#estimator">{tile('sticky-scale')}<T>Gold Valuation</T></Link>
      <a className={styles.whatsapp} href={whatsappUrl()} target="_blank" rel="noreferrer">
        <Icon name="sticky-wa" size={24} />
        {PHONE}
      </a>
    </aside>
  );
}
