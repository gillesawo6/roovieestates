import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Magnetic } from '../motion/Magnetic';

function ArrowSwap({ icon: Icon = ArrowRight }) {
  return (
    <span className="btn__icon" aria-hidden="true">
      <Icon strokeWidth={1.75} />
      <Icon strokeWidth={1.75} />
    </span>
  );
}

/**
 * One button for the whole site.
 *  - `to` → internal router link, `href` → external/tel/mailto, otherwise <button>.
 *  - `variant`: gold (primary), dark, ghost, glass (over media).
 *  - `magnetic` adds the desktop magnetic hover.
 */
export function Button({
  to,
  href,
  variant = 'gold',
  size,
  block,
  icon = ArrowRight,
  iconStart,
  showIcon = true,
  magnetic = false,
  className = '',
  children,
  ...rest
}) {
  const cls = ['btn', `btn--${variant}`, size && `btn--${size}`, block && 'btn--block', className].filter(Boolean).join(' ');
  const StartIcon = iconStart;
  const inner = (
    <>
      {StartIcon && <StartIcon size={18} strokeWidth={1.75} aria-hidden="true" />}
      <span>{children}</span>
      {showIcon && !StartIcon && <ArrowSwap icon={icon} />}
    </>
  );

  let el;
  if (to) {
    el = (
      <Link to={to} className={cls} {...rest}>
        {inner}
      </Link>
    );
  } else if (href) {
    const external = /^https?:/.test(href);
    el = (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {inner}
        {external && <span className="visually-hidden"> (opens in a new tab)</span>}
      </a>
    );
  } else {
    el = (
      <button type="button" className={cls} {...rest}>
        {inner}
      </button>
    );
  }

  return magnetic ? <Magnetic>{el}</Magnetic> : el;
}

/** Understated text link with a drawing underline and arrow swap. */
export function TextLink({ to, href, children, icon, className = '', ...rest }) {
  const content = (
    <>
      <span className="text-link__label">{children}</span>
      <ArrowSwap icon={icon} />
    </>
  );
  if (to)
    return (
      <Link to={to} className={`text-link ${className}`} {...rest}>
        {content}
      </Link>
    );
  const external = /^https?:/.test(href || '');
  return (
    <a
      href={href}
      className={`text-link ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {content}
      {external && <span className="visually-hidden"> (opens in a new tab)</span>}
    </a>
  );
}
