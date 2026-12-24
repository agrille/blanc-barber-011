import React from 'react';

type RollButtonVariant = 'light' | 'dark' | 'oxblood' | 'outline-light' | 'outline-dark';
type RollButtonSize = 'sm' | 'md';

interface RollButtonProps {
  children: React.ReactNode;
  variant?: RollButtonVariant;
  size?: RollButtonSize;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const VARIANT_CLASSES: Record<
  RollButtonVariant,
  { base: string; wipe: string; hoverText: string }
> = {
  light: {
    base: 'bg-[#F2F0EB] text-[#070708] border border-[#F2F0EB]',
    wipe: 'bg-[#A61720]',
    hoverText: 'text-[#F2F0EB]',
  },
  dark: {
    base: 'bg-[#070708] text-[#F2F0EB] border border-[#070708]',
    wipe: 'bg-[#A61720]',
    hoverText: 'text-[#F2F0EB]',
  },
  oxblood: {
    base: 'bg-[#A61720] text-[#F2F0EB] border border-[#A61720]',
    wipe: 'bg-[#F2F0EB]',
    hoverText: 'text-[#070708]',
  },
  'outline-light': {
    base: 'bg-transparent text-[#F2F0EB] border border-[#F2F0EB]/40 hover:border-[#F2F0EB]',
    wipe: 'bg-[#F2F0EB]',
    hoverText: 'text-[#070708]',
  },
  'outline-dark': {
    base: 'bg-transparent text-[#070708] border border-[#070708]/35 hover:border-[#070708]',
    wipe: 'bg-[#070708]',
    hoverText: 'text-[#F2F0EB]',
  },
};

export const RollButton: React.FC<RollButtonProps> = ({
  children,
  variant = 'light',
  size = 'md',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
  icon,
}) => {
  const style = VARIANT_CLASSES[variant];
  const sizeClass =
    size === 'sm'
      ? 'min-h-[40px] px-4 py-2 text-[0.875rem]'
      : 'min-h-[48px] px-6 py-3 text-[0.9375rem]';

  const sharedClass = `roll-btn inline-flex items-center justify-center gap-2 rounded-[2px] font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61720] focus-visible:ring-offset-2 disabled:opacity-45 disabled:cursor-not-allowed ${style.base} ${sizeClass} ${className}`;

  const content = (
    <>
      <span className={`roll-btn-wipe ${style.wipe}`} aria-hidden="true" />
      {icon && <span className="relative z-10 shrink-0">{icon}</span>}
      <span className="roll-btn-track relative z-10">
        <span className="roll-btn-label roll-btn-label-main">{children}</span>
        <span
          className={`roll-btn-label roll-btn-label-clone ${style.hoverText}`}
          aria-hidden="true"
        >
          {children}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={sharedClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={sharedClass}>
      {content}
    </button>
  );
};
