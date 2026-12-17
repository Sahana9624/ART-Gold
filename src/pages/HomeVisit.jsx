import VisitForm from '../components/VisitForm.jsx';
import { asset } from '../data.js';
import PurityGuide from '../components/PurityGuide.jsx';
import { T } from '../i18n/index.jsx';
import styles from '../styles/pages/HomeVisit.module.css';

const NOTES = [
  'Your visit is confirmed only after the ART Gold team replies on WhatsApp.',
  'You will not be asked for ID or documents on this website.',
  'Visit details, timing and coverage are confirmed by the team.',
];

export default function HomeVisit() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className="eyebrow"><T>Home visit request</T></p>
          <h1><T>Request a Home Visit</T></h1>
          <p><T>Share your details and continue on WhatsApp. Our team will confirm your request and explain the next steps.</T></p>
          <ul>{NOTES.map((note) => <li key={note}><img className={styles.tick} src={asset('tick-deep.svg')} alt="" /><T>{note}</T></li>)}</ul>
        </div>
      </section>
      <div className={`card ${styles.card}`}>
        <VisitForm />
      </div>
      <PurityGuide />
    </div>
  );
}
