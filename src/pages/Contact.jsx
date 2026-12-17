import { useState } from 'react';
import Field, { mobileProps, nameProps, submitToWhatsApp } from '../components/Field.jsx';
import { Icon } from '../components/ui.jsx';
import { EMAIL, HOURS, PHONE, PHONE_HREF, whatsappUrl } from '../data.js';
import { T } from '../i18n/index.jsx';
import styles from '../styles/pages/Contact.module.css';

const TYPES = ['Home Visit', 'Gold Valuation', 'Store Visit', 'Pledged Gold Enquiry', 'General Enquiry'];
const CONTACTS = [
  ['c-phone', 'Phone', PHONE, PHONE_HREF],
  ['c-wa', 'WhatsApp', PHONE, whatsappUrl()],
  ['c-mail', 'Email', EMAIL, `mailto:${EMAIL}`],
  ['store', 'Branches and hours', 'Trichy, Gingee, Kulithalai', '/#stores', HOURS],
];

export default function Contact() {
  const [type, setType] = useState(TYPES[0]);
  return (
    <section className={styles.contact}>
      <div className={styles.intro}>
        <p className="eyebrow"><T>Contact</T></p>
        <h1><T>Let&apos;s Talk About Your Gold.</T></h1>
        <p><T>Have a question or want to request a home visit? Connect with our team.</T></p>
      </div>
      <form className={`card ${styles.form}`} onSubmit={(event) => submitToWhatsApp(event, whatsappUrl, 'Enquiry')}>
        <h2><T>Send an enquiry</T></h2>
        <Field label="Full Name" name="Name" required {...nameProps} />
        <Field label="Mobile Number" name="Mobile" prefix="+91" required {...mobileProps} />
        <Field label="City" name="City" rule="city" placeholder="e.g. Trichy" autoComplete="address-level2" />
        <fieldset>
          <legend><T>Inquiry Type</T></legend>
          <div className="chips">
            {TYPES.map((item) => (
              <button key={item} type="button" className="chip" aria-pressed={type === item} onClick={() => setType(item)}>
                <T>{item}</T>
              </button>
            ))}
          </div>
          <input type="hidden" name="Inquiry type" value={type} />
        </fieldset>
        <Field label="Message" name="Message" multiline rows={3} maxLength={500} placeholder="How can we help you?" />
        <button type="submit" className="btn btn-gold btn-block">
          <Icon name="home-gold" />
          <span><T>Send Enquiry</T></span>
        </button>
      </form>
      <ul className={styles.list}>
        {CONTACTS.map(([icon, label, value, href, extra]) => (
          <li key={label}>
            <a className="card" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
              <span className="tile"><Icon name={icon} size={22} /></span>
              <span>
                <small><T>{label}</T></small>
                <strong><T>{value}</T></strong>
                {extra && <em><T>{extra}</T></em>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
