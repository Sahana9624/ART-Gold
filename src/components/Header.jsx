import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Emblem, Icon } from './ui.jsx';
import { useExit, useIsMobile, useScrollLock } from '../hooks.js';
import { PHONE_LOGO } from '../data.js';
import { T, useLanguage, useT } from '../i18n/index.jsx';
import styles from '../styles/components/Header.module.css';

const LINKS = [
  ['/', 'Home'],
  ['/about', 'About Us'],
];

function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  const t = useT();
  return (
    <div className={styles.lang} role="group" aria-label={t('Language')}>
      {[['en', 'EN'], ['ta', 'தமிழ்']].map(([code, label]) => (
        <button key={code} type="button" lang={code} aria-pressed={language === code} onClick={() => setLanguage(code)}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default function Header() {
  const t = useT();
  const isMobile = useIsMobile();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [closing, closeMenu] = useExit(() => setOpen(false));
  const header = useRef(null);
  useScrollLock(open);

  useEffect(() => setOpen(false), [isMobile]);
  useEffect(() => { if (open && !closing) closeMenu(); }, [pathname]); // after pressing Back; a tapped link has already closed it

  // While the menu is open: a tap anywhere outside it or Esc closes it, and the page behind cannot be reached.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && closeMenu();
    const onTap = (event) => !event.target.closest('[data-menu]') && closeMenu();
    const behind = [...header.current.parentElement.children].filter((element) => element !== header.current && !element.contains(header.current));
    behind.forEach((element) => { element.inert = true; });
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onTap);
    return () => {
      behind.forEach((element) => { element.inert = false; });
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onTap);
    };
  }, [open, closeMenu]);

  const contact = (
    <Link to="/contact" className="btn btn-gold btn-sm">
      <Icon name="home-gold" />
      <span><T>Contact Us</T></span>
    </Link>
  );
  const nav = LINKS.map(([to, label]) => (
    <NavLink key={to} to={to} end>
      <T>{label}</T>
    </NavLink>
  ));

  return (
    <header ref={header} className={styles.header}>
      <div className={styles.inner}>
        <Link to="/" className="brand">
          <Emblem size={isMobile ? PHONE_LOGO : 72} />
          <span>
            <strong>ART GOLD EXCHANGE</strong>
            <small>GOLD FOR CASH</small>
          </span>
        </Link>
        {isMobile ? (
          <button type="button" className={styles.menuButton} data-menu aria-label={t('Menu')} aria-expanded={open} onClick={() => (open ? closeMenu() : setOpen(true))}>
            <span />
          </button>
        ) : (
          <>
            <nav className={styles.nav}>{nav}</nav>
            <div className={styles.actions}>
              <LanguageSwitch />
              {contact}
            </div>
          </>
        )}
      </div>
      {/* Phones: the same links, language switch and button as the desktop header, in a menu that drops down */}
      {isMobile && open && (
        <>
          <div className={`${styles.shade} ${closing ? styles.closing : ''}`} />
          <div data-menu className={`${styles.drawer} ${closing ? styles.closing : ''}`} onClick={(event) => event.target.closest('a') && closeMenu()}>
            <nav className={styles.nav}>{nav}</nav>
            <div className={styles.actions}>
              <LanguageSwitch />
              {contact}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
