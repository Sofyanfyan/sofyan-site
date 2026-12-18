'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '@/lib/utils';

export interface PortfolioLinkButtonProps {
  /** Destination URL for the portfolio link. */
  href: string;
  /** Text displayed inside the pill button. @default 'View Portfolio' */
  label?: string;
  /** Whether to open the link in a new browser tab. @default true */
  openInNewTab?: boolean;
  /** Accent color matching the dashboard card border & hover fill. @default '#e0f2fe' */
  accentColor?: string;
  /** Primary text color on hover accent fill. @default '#0f172a' */
  onAccentForegroundColor?: string;
  /** Secondary/icon color on hover accent fill. @default '#475569' */
  onAccentMutedForegroundColor?: string;
  className?: string;
}

export function PortfolioLinkButton({
  href,
  label = 'View Portfolio',
  openInNewTab = true,
  accentColor = '#e0f2fe',
  onAccentForegroundColor = '#0f172a',
  onAccentMutedForegroundColor = '#475569',
  className,
}: PortfolioLinkButtonProps) {
  const containerRef = useRef<HTMLAnchorElement>(null);
  const overlayRef = useRef<HTMLSpanElement>(null);

  const initialClipPath = 'circle(0% at 32px 50%)';
  const hoverClipPath = 'circle(150% at 32px 50%)';

  useGSAP(
    () => {
      gsap.set(overlayRef.current, { clipPath: initialClipPath });
    },
    { scope: containerRef }
  );

  const handleEnter = () => {
    gsap.killTweensOf(overlayRef.current);
    gsap.to(overlayRef.current, {
      clipPath: hoverClipPath,
      duration: 0.7,
      ease: 'expo.inOut',
    });
  };

  const handleLeave = () => {
    gsap.killTweensOf(overlayRef.current);
    gsap.to(overlayRef.current, {
      clipPath: initialClipPath,
      duration: 1.2,
      ease: 'expo.out(1, 1)',
    });
  };

  return (
    <a
      ref={containerRef}
      href={href}
      target={openInNewTab ? '_blank' : undefined}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      style={{ borderColor: accentColor }}
      className={cn(
        'group relative inline-flex cursor-pointer overflow-hidden rounded-full border-2 font-mono text-sm font-medium tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
    >
      {/* Base layer (matches card default state) */}
      <span className="flex items-center gap-3 bg-card px-6 py-3 text-card-foreground">
        <Briefcase className="h-4 w-4 text-muted-foreground" />
        <span>{label}</span>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
      </span>

      {/* Overlay layer (GSAP circular reveal matching AnimatedProfileCard) */}
      <span
        ref={overlayRef}
        aria-hidden="true"
        style={{
          backgroundColor: accentColor,
          color: onAccentForegroundColor,
        }}
        className="pointer-events-none absolute inset-0 flex items-center gap-3 px-6 py-3"
      >
        <Briefcase
          className="h-4 w-4"
          style={{ color: onAccentMutedForegroundColor }}
        />
        <span>{label}</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          style={{ color: onAccentMutedForegroundColor }}
        />
      </span>
    </a>
  );
}
