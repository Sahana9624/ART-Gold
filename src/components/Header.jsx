import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Button, Emblem, Icon } from './ui.jsx';
import { useExit, useIsMobile, useScrollLock } from '../hooks.js';
import { asset, PHONE, PHONE_HREF } from '../data.js';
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
  useEffect(() => { if (open) closeMenu(); }, [pathname]); // after following a link or pressing Back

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

  if (!isMobile) {
    return (
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" className="brand">
            <Emblem />
            <span>
              <strong>{pathname === '/' ? 'ART GOLD EXCHANGE' : 'ART GOLD'}</strong>
              <small>{pathname === '/' ? 'GOLD FOR CASH' : 'GOLD & JEWELLERY'}</small>
            </span>
          </Link>
          <nav className={styles.nav}>
            {LINKS.map(([to, label]) => (
              <NavLink key={to} to={to} end>
                <T>{label}</T>
              </NavLink>
            ))}
          </nav>
          <div className={styles.actions}>
            <LanguageSwitch />
            <Link to="/contact" className="btn btn-gold btn-sm">
              <Icon name="home-gold" />
              <span><T>Contact Us</T></span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      <div className={styles.topbar}>
        <Link to="/#estimator">
          <img src={asset('dot.svg')} width="8" height="8" alt="" />
          <T>Estimate your gold</T>
        </Link>
        <a href={PHONE_HREF}>{PHONE}</a>
      </div>
      <header ref={header} className={`${styles.header} ${styles.mobile}`}>
        <Link to="/" className="brand">
          <img src={asset('logo-emblem.svg')} width="40" height="40" alt="" />
          <strong>ART GOLD</strong>
        </Link>
        <LanguageSwitch />
        <button type="button" className={styles.menuButton} data-menu aria-label={t('Menu')} aria-expanded={open} onClick={() => (open ? closeMenu() : setOpen(true))}>
          <Icon name="menu" size={24} />
        </button>
        {open && (
          <>
            <div className={`${styles.shade} ${closing ? styles.closing : ''}`} />
            <nav data-menu className={`${styles.drawer} ${closing ? styles.closing : ''}`}>
              {[...LINKS, ['/contact', 'Contact Us']].map(([to, label]) => (
                <NavLink key={to} to={to} end onClick={closeMenu}>
                  <T>{label}</T>
                </NavLink>
              ))}
              <Button href={PHONE_HREF} className="btn-block"><T phone={PHONE}>{'Call {phone}'}</T></Button>
            </nav>
          </>
        )}
      </header>
    </>
  );
}
