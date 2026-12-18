import { useState } from 'react';
import { Icon } from '../components/ui.jsx';
import { FAQS, PHONE } from '../data.js';
import { T } from '../i18n/index.jsx';
import styles from '../styles/sections/Faq.module.css';

export default function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <section className={styles.faq}>
      <header>
        <p className="eyebrow"><T>FAQ</T></p>
        <h2><T>Frequently Asked Questions</T></h2>
        <p className={styles.lead}><T phone={PHONE}>{"Can't find your answer? Call or WhatsApp {phone}."}</T></p>
      </header>
      <div className={styles.list}>
        {FAQS.map(([question, answer], index) => (
          <div key={question} className={`${styles.item} ${open === index ? styles.open : ''}`}>
            <h3>
              <button type="button" aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}>
                <T>{question}</T>
                <Icon name="plus" />
              </button>
            </h3>
            {open === index && <p><T>{answer}</T></p>}
          </div>
        ))}
      </div>
    </section>
  );
}
