import { Link } from 'react-router-dom';
import { Icon } from './ui.jsx';
import { T } from '../i18n/index.jsx';
import styles from '../styles/components/QuickCard.module.css';

const ITEMS = [
  ['svc-home', 'Request a Home Visit', 'Tell us where to reach you and our team will help you with the next steps.', 'Request Visit', '/home-visit'],
  ['calc', 'Check Gold Value', 'Get an indicative value for your gold using our online estimator.', 'Calculate Value', '/#estimator'],
  ['store', 'Find Nearby Store', 'Explore ART Gold branches and contact the location convenient for you.', 'Find Store', '/#stores'],
];

export default function QuickCard() {
  return (
    <section className={styles.card}>
      {ITEMS.map(([icon, title, text, action, to]) => (
        <div key={title}>
          <span className="tile">
            <Icon name={icon} size={22} />
          </span>
          <h3><T>{title}</T></h3>
          <p><T>{text}</T></p>
          <Link to={to}><T>{action}</T><Icon name="arrow-deep" size={18} /></Link>
        </div>
      ))}
    </section>
  );
}
