import Dialog from './Dialog.jsx';
import VisitForm from './VisitForm.jsx';
import { T } from '../i18n/index.jsx';
import styles from '../styles/components/VisitModal.module.css';

export default function VisitModal({ onClose }) {
  return (
    <Dialog label="Request a Home Visit" className={styles.modal} closeClassName={styles.close} onClose={onClose}>
      <div className={styles.body}>
        <div className={styles.photo}>
          <div>
            <h2><T>Request a Home Visit</T></h2>
            <p><T>Share your details and continue on WhatsApp. Our team will confirm your request and explain the next steps.</T></p>
          </div>
        </div>
        <div className={styles.form}>
          <VisitForm />
        </div>
      </div>
    </Dialog>
  );
}
