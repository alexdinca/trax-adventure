import React from 'react';

/**
 * Public typography (docs/design-refresh-plan.md §5, §6.3).
 * One family (IBM Plex Sans). Text colour is inherited from the band it sits on
 * (ink band → light text, paper band → ink text), so these components set no
 * colour unless the caller does. No opacity on text, no mono, no wide tracking.
 */

interface TextProps {
  children: React.ReactNode;
  className?: string;
}

export const Headline: React.FC<TextProps> = ({ children, className = '' }) => (
  <h2 className={`font-sans font-semibold text-[30px] md:text-[44px] leading-[1.15] tracking-normal ${className}`}>
    {children}
  </h2>
);

/** h3 by default; pass as="h2" where it sits directly under the page's h1. */
export const SubHeadline: React.FC<TextProps & { as?: 'h2' | 'h3' }> = ({ children, className = '', as: Tag = 'h3' }) => (
  <Tag className={`font-sans font-semibold text-[22px] md:text-[26px] leading-snug tracking-normal mb-5 ${className}`}>
    {children}
  </Tag>
);

export const Body: React.FC<TextProps> = ({ children, className = '' }) => (
  <p className={`font-body font-normal text-lg md:text-xl leading-[1.65] max-w-[62ch] ${className}`}>
    {children}
  </p>
);

/**
 * A short label of one to three words: uppercase, 14–15px, tracking 0.06em.
 * Ochre on dark, deep ochre on paper (via --label-color, set by Band).
 */
export const Label: React.FC<TextProps> = ({ children, className = '' }) => (
  <span className={`font-sans font-semibold text-[14px] md:text-[15px] uppercase tracking-[0.06em] text-[color:var(--label-color)] ${className}`}>
    {children}
  </span>
);

/**
 * Emphasis inside body copy: semibold in the band's accent (ochre on dark, deep
 * ochre on light), replacing the old ochre spans that failed contrast on paper.
 */
export const Em: React.FC<TextProps> = ({ children, className = '' }) => (
  <span className={`font-semibold text-[color:var(--label-color)] ${className}`}>{children}</span>
);

/** Old name, kept so existing pages compile; it now renders as `Label`. */
export const MonoLabel = Label;

export const Divider: React.FC = () => (
  <div className="w-12 h-[2px] bg-trax-ochre my-10" />
);
