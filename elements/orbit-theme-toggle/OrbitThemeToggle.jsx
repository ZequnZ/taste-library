import * as React from 'react';
import './OrbitThemeToggle.css';

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

// Sun icon adapted from Lucide (https://lucide.dev, ISC License, (c) Lucide Contributors).
function SunIcon({ size }) {
  return (
    <svg width={size} height={size} {...iconProps}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
    </svg>
  );
}

function MoonIcon({ size }) {
  return (
    <svg width={size} height={size} {...iconProps}>
      <path d="M19.9 13.4A8 8 0 1 1 10.6 4.1a6.8 6.8 0 0 0 9.3 9.3Z" />
    </svg>
  );
}

export default function OrbitThemeToggle({
  isDark: controlled,
  defaultDark = false,
  onChange,
  size = 72,
  iconSize = 32,
  orbitRadius = 44,
  orbitAngle = 75,
  duration = 800,
  easing = 'cubic-bezier(0.34, 1.56, 0.64, 1)',
  fade = true,
  keepUpright = true,
  sunIcon: Sun = SunIcon,
  moonIcon: Moon = MoonIcon,
  ariaLabel = 'Dark mode',
  className = '',
  style,
}) {
  const [inner, setInner] = React.useState(defaultDark);
  const isDark = controlled ?? inner;
  const groupAngle = isDark ? -orbitAngle : 0;

  const toggle = () => {
    const next = !isDark;
    if (controlled === undefined) setInner(next);
    onChange?.(next);
  };

  const renderIcon = (angle, visible, children) => (
    <span
      className="orbit-theme-toggle-position"
      style={{ transform: `rotate(${angle}deg) translateY(${-orbitRadius}px)` }}
    >
      <span
        className="orbit-theme-toggle-icon"
        style={{
          transform: `translate(-50%, -50%) rotate(${keepUpright ? -(groupAngle + angle) : 0}deg)`,
          opacity: fade ? Number(visible) : 1,
        }}
      >
        {children}
      </span>
    </span>
  );

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={ariaLabel}
      onClick={toggle}
      className={`orbit-theme-toggle ${className}`.trim()}
      style={{
        '--orbit-theme-toggle-size': `${size}px`,
        '--orbit-theme-toggle-icon-size': `${iconSize}px`,
        '--orbit-theme-toggle-radius': `${orbitRadius}px`,
        '--orbit-theme-toggle-duration': `${duration}ms`,
        '--orbit-theme-toggle-easing': easing,
        ...style,
      }}
    >
      <span className="orbit-theme-toggle-pivot" style={{ transform: `rotate(${groupAngle}deg)` }}>
        {renderIcon(0, !isDark, <Sun size={iconSize} />)}
        {renderIcon(orbitAngle, isDark, <Moon size={iconSize} />)}
      </span>
    </button>
  );
}
