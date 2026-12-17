import { useLayoutEffect, useRef, useState } from 'react';
import { T } from '../i18n/index.jsx';
import { asset } from '../data.js';

export function Icon({ name, size = 20, className = '' }) {
  return <img className={`icon ${className}`} src={asset(`${name}.svg`)} width={size} height={size} alt="" />;
}

/* Renders the logo mark, which is cropped out of a taller source image. */
export function Emblem({ size = 72, className = '' }) {
  return (
    <span className={`emblem ${className}`} style={{ width: size, height: size * 1.014 }}>
      <img src={asset('emblem.webp')} alt="" />
    </span>
  );
}

export function Button({ variant = 'gold', icon, className = '', href, children, ...props }) {
  const classes = `btn btn-${variant} ${className}`;
  const content = (
    <>
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </>
  );
  if (href) {
    const external = href.startsWith('http');
    return (
      <a className={classes} href={href} {...(external && { target: '_blank', rel: 'noreferrer' })} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}

export function SectionHead({ eyebrow, title, children, className = '' }) {
  return (
    <header className={`section-head ${className}`}>
      {eyebrow && <p className="eyebrow"><T>{eyebrow}</T></p>}
      <h2><T>{title}</T></h2>
      {children && <p className="lead"><T>{children}</T></p>}
    </header>
  );
}

/* Keeps a fixed-size composition from the design intact on narrower screens.
   trim(scale, viewportHeight) optionally returns how many design pixels to crop off the top. */
export function Scale({ width, height, trim, className = '', children }) {
  const ref = useRef(null);
  const [view, setView] = useState({ scale: 1, viewportHeight: window.innerHeight });
  useLayoutEffect(() => {
    const element = ref.current;
    const update = () => setView({ scale: Math.min(1, element.clientWidth / width), viewportHeight: window.innerHeight });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [width]);
  const { scale, viewportHeight } = view;
  const top = trim ? trim(scale, viewportHeight) : 0;
  return (
    <div ref={ref} className={`scale ${className}`} style={{ height: (height - top) * scale }}>
      <div style={{ width, height, transform: `translateX(-50%) scale(${scale}) translateY(${-top}px)` }}>{children}</div>
    </div>
  );
}
