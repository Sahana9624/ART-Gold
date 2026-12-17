import { Button, Icon, Scale, SectionHead } from '../components/ui.jsx';
import { useRequestVisit } from '../App.jsx';
import { useInView, useIsMobile } from '../hooks.js';
import { asset } from '../data.js';
import { T, useT } from '../i18n/index.jsx';
import styles from '../styles/sections/HowItWorks.module.css';

const STEPS = [
  ['send', 'Request a Visit', 'Submit your contact details through the website or contact ART Gold on WhatsApp.'],
  ['scan', 'Confirm and Assess', 'ART Gold confirms the visit details through WhatsApp. During the visit, the gold is inspected and assessed.', 'ART Gold confirms the visit details through WhatsApp. During the arranged visit, the gold is inspected and assessed.'],
  ['check-circle', 'Review Your Offer', 'Review the valuation after verification and decide whether to proceed with the transaction.'],
];

function Step({ index, className = '', mobile }) {
  const [icon, title, text, mobileText = text] = STEPS[index];
  return (
    <article className={`card ${styles.step} ${className}`}>
      <div className={styles.top}>
        <span className="tile tile-round">
          <Icon name={icon} size={22} />
        </span>
        <span className={styles.number}>0{index + 1}</span>
      </div>
      <h3><T>{title}</T></h3>
      <p><T>{mobile ? mobileText : text}</T></p>
    </article>
  );
}

export default function HowItWorks() {
  const t = useT();
  const isMobile = useIsMobile();
  const requestVisit = useRequestVisit();
  const [stageRef, inView] = useInView();
  return (
    <section className={styles.how} id="how">
      <SectionHead eyebrow="How it works" title="Selling Gold, Made Simple.">
        Get the true value of your gold, tested in front of you and paid on the spot.
      </SectionHead>
      {isMobile ? (
        <div className={styles.mobile}>
          <img src={asset('how-person-m.webp')} alt={t('ART Gold advisor')} />
          {STEPS.map((step, index) => <Step key={step[1]} index={index} mobile />)}
          <Button icon="home-gold" className="btn-block" onClick={requestVisit}><T>Request Your Home Visit</T></Button>
        </div>
      ) : (
        <div ref={stageRef} className={inView ? undefined : 'await-view'}>
          <Scale width={840} height={576}>
            <Step index={0} className={styles.step1} />
            <Step index={1} className={styles.step2} />
            <div className={styles.person}>
              <img src={asset('how-person.webp')} alt={t('ART Gold advisor')} />
            </div>
            <Step index={2} className={styles.step3} />
          </Scale>
        </div>
      )}
    </section>
  );
}
