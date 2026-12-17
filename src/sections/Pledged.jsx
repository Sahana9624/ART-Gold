import { Button, Icon } from '../components/ui.jsx';
import { PHONE_HREF, whatsappUrl } from '../data.js';
import { T } from '../i18n/index.jsx';
import styles from '../styles/sections/Pledged.module.css';

export default function Pledged() {
  return (
    <section className={styles.pledged}>
      <p className="eyebrow"><T>Pledged gold</T></p>
      <h2><T>Need Help With Pledged Gold?</T></h2>
      <p className={styles.lead}><T>Connect with ART Gold to learn about the available options and process for pledged gold.</T></p>
      <p className={styles.note}><T>Eligibility, process, charges and policies are confirmed by the ART Gold team.</T></p>
      <Button href={PHONE_HREF} icon="home-gold" className="btn-block"><T>Talk to Our Team</T></Button>
      <Button href={whatsappUrl('I have a question about pledged gold.')} variant="ghost" icon="wa-ivory" className="btn-block"><T>WhatsApp Enquiry</T></Button>
      <div className={styles.card}>
        <span className="tile"><Icon name="lock" size={22} /></span>
        <h3><T>Questions you can ask our team</T></h3>
        <ul>
          {['Whether your pledged gold can be assisted', 'What details and documents are needed', 'Applicable charges, policies and timelines'].map((question) => (
            <li key={question}><Icon name="check" size={18} /><T>{question}</T></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
