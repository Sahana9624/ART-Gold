import { useState } from 'react';
import Field, { focusFirstInvalid, mobileProps, nameProps, submitToWhatsApp } from './Field.jsx';
import { Icon } from './ui.jsx';
import { whatsappUrl } from '../data.js';
import { T } from '../i18n/index.jsx';
import styles from '../styles/components/VisitForm.module.css';

export default function VisitForm() {
  const [consentMissing, setConsentMissing] = useState(false);
  const handleConsentInvalid = (event) => {
    event.preventDefault();
    setConsentMissing(true);
    focusFirstInvalid(event.target);
  };
  return (
    <form className={styles.form} onSubmit={(event) => submitToWhatsApp(event, whatsappUrl, 'Home visit request')}>
      <div className={styles.head}>
        <h3><T>Your details</T></h3>
        <p><T>Used to check the nearest ART Gold team.</T></p>
      </div>
      <Field label="Full Name" name="Name" required {...nameProps} />
      <Field label="Mobile Number" name="Mobile" prefix="+91" required {...mobileProps} />
      <Field label="PIN Code" name="PIN code" rule="pin" inputMode="numeric" autoComplete="postal-code" placeholder="6-digit PIN code" required />
      <div>
        <label className={`${styles.consent} ${consentMissing ? styles.consentMissing : ''}`}>
          <input type="checkbox" name="consent" required aria-invalid={consentMissing} onChange={(event) => setConsentMissing(!event.target.checked)} onInvalid={handleConsentInvalid} />
          <span><T>I agree to be contacted by ART Gold on WhatsApp about this request. Your home visit is subject to confirmation by the ART Gold team on WhatsApp.</T></span>
        </label>
        {consentMissing && <p className="field-warning" role="alert"><T>Tick this box to continue</T></p>}
      </div>
      <button type="submit" className="btn btn-gold btn-block">
        <Icon name="home-gold" />
        <span><T>Continue on WhatsApp</T></span>
      </button>
    </form>
  );
}
