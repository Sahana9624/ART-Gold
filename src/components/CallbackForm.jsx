import Field, { mobileProps, nameProps, submitToWhatsApp, weightProps } from './Field.jsx';
import { Icon } from './ui.jsx';
import { T } from '../i18n/index.jsx';
import { whatsappUrl } from '../data.js';

/* "Sell your gold today" form: inline in the phone hero, in a popup on desktop. Each caller styles it. */
export default function CallbackForm({ className }) {
  return (
    <form className={className} onSubmit={(event) => submitToWhatsApp(event, whatsappUrl, 'Call back request')}>
      <h2><T>Sell your gold today</T></h2>
      <p><T>Share a few details and our team will call you back.</T></p>
      <Field label="Full name" name="Name" required {...nameProps} />
      <Field label="Mobile number" name="Mobile" required {...mobileProps} />
      <Field label="Approximate gold weight (grams)" name="Weight (g)" {...weightProps} placeholder="Optional, e.g. 12" helper="Optional. We weigh it in front of you at the branch." />
      <button type="submit" className="btn btn-gold btn-block">
        <Icon name="home-gold" />
        <span><T>Request a Call Back</T></span>
      </button>
    </form>
  );
}
