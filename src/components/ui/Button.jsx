import { Link } from 'react-router-dom';
import { ArrowIcon } from './Icons.jsx';

/**
 * Pill button with a sliding arrow (original "Button-module" styles).
 * variant: 'primary' | 'ghost' | 'inverse'; size: 'sm' | undefined.
 * Pass `to` for an in-app route, `href` for an anchor (#section, mailto:, external).
 */
export default function Button({ to, href, variant = 'primary', size, className = '', iconSize = 14, children, ...rest }) {
  const classes = [
    'Button-module__ByLyja__button',
    `Button-module__ByLyja__${variant}`,
    size && `Button-module__ByLyja__${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');
  const content = (
    <>
      <span className="Button-module__ByLyja__label">{children}</span>
      <span className="Button-module__ByLyja__arrow">
        <ArrowIcon size={iconSize} className="Button-module__ByLyja__icon" />
      </span>
    </>
  );
  if (to)
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
