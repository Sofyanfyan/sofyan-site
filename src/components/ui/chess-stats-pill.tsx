'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

export interface ChessRatings {
  rapid: number | null;
  blitz: number | null;
  bullet: number | null;
}

interface ChessStatsApiResponse {
  chess_rapid?: { last?: { rating?: number } };
  chess_blitz?: { last?: { rating?: number } };
  chess_bullet?: { last?: { rating?: number } };
}

interface CacheEntry {
  ratings: ChessRatings;
  fetchedAt: number;
}

const CACHE_TTL_MS = 5 * 60 * 1000;
const statsCache = new Map<string, CacheEntry>();

function getCachedRatings(username: string): ChessRatings | null {
  const cached = statsCache.get(username);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.ratings;
  }
  return null;
}

export const ChessComIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <circle cx="12" cy="6" r="3" />
    <path d="M8.5 11h7" />
    <path d="M9.5 11 8 18h8l-1.5-7" />
    <path d="M6 21h12a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1Z" />
  </svg>
);

export interface ChessStatsPillProps {
  /** Chess.com username (used for both API lookup and profile link). */
  username: string;
  /** Optional custom profile URL. Defaults to https://www.chess.com/member/{username}. */
  href?: string;
  /** Whether to open the link in a new browser tab. @default true */
  openInNewTab?: boolean;
  /** Chess.com accent color for border, icon, and hover reveal. @default '#81b64c' */
  accentColor?: string;
  /** Primary text color on hover accent fill. @default '#0a1204' */
  onAccentForegroundColor?: string;
  /** Muted label/icon color on hover accent fill. @default '#1b2e0c' */
  onAccentMutedForegroundColor?: string;
  className?: string;
}

interface StatItem {
  key: keyof ChessRatings;
  label: string;
}

const STAT_ITEMS: StatItem[] = [
  { key: 'rapid', label: 'Rapid' },
  { key: 'blitz', label: 'Blitz' },
  { key: 'bullet', label: 'Bullet' },
];

type FetchStatus = 'loading' | 'success' | 'error';

export function ChessStatsPill({
  username,
  href,
  openInNewTab = true,
  accentColor = '#81b64c',
  onAccentForegroundColor = '#0a1204',
  onAccentMutedForegroundColor = '#1b2e0c',
  className,
}: ChessStatsPillProps) {
  const normalizedUsername = username.trim().toLowerCase();
  const profileUrl = href ?? `https://www.chess.com/member/${username.trim()}`;

  const cachedRatings = getCachedRatings(normalizedUsername);
  const [fetchResult, setFetchResult] = useState<{
    username: string;
    status: 'success' | 'error';
    ratings: ChessRatings | null;
  } | null>(null);

  const ratings =
    cachedRatings ??
    (fetchResult?.username === normalizedUsername ? fetchResult.ratings : null);

  const status: FetchStatus = cachedRatings
    ? 'success'
    : fetchResult?.username === normalizedUsername
      ? fetchResult.status
      : 'loading';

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

  useEffect(() => {
    if (getCachedRatings(normalizedUsername)) {
      return;
    }

    const controller = new AbortController();

    fetch(
      `https://api.chess.com/pub/player/${encodeURIComponent(normalizedUsername)}/stats`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Chess.com API responded with ${res.status}`);
        }
        return res.json() as Promise<ChessStatsApiResponse>;
      })
      .then((data) => {
        const nextRatings: ChessRatings = {
          rapid: data.chess_rapid?.last?.rating ?? null,
          blitz: data.chess_blitz?.last?.rating ?? null,
          bullet: data.chess_bullet?.last?.rating ?? null,
        };
        statsCache.set(normalizedUsername, {
          ratings: nextRatings,
          fetchedAt: Date.now(),
        });
        setFetchResult({
          username: normalizedUsername,
          status: 'success',
          ratings: nextRatings,
        });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setFetchResult({
          username: normalizedUsername,
          status: 'error',
          ratings: null,
        });
      });

    return () => controller.abort();
  }, [normalizedUsername]);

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

  const hasAnyRating =
    ratings !== null &&
    (ratings.rapid !== null || ratings.blitz !== null || ratings.bullet !== null);

  const ariaLabel = hasAnyRating
    ? `Chess.com profile for ${username} — Rapid ${ratings.rapid ?? 'unrated'}, Blitz ${ratings.blitz ?? 'unrated'}, Bullet ${ratings.bullet ?? 'unrated'}`
    : `Chess.com profile for ${username}`;

  const renderStripContent = (isOverlay: boolean) => (
    <>
      <span className="flex shrink-0 items-center gap-2.5">
        <ChessComIcon
          className={cn('h-4 w-4 shrink-0', !isOverlay && 'opacity-85')}
          style={{ color: isOverlay ? onAccentForegroundColor : accentColor }}
        />
        <span className="flex flex-col leading-tight">
          <span className="text-[11px] font-semibold tracking-wide">
            Chess.com
          </span>
          <span
            className={cn(
              'text-[10px]',
              !isOverlay && 'text-muted-foreground'
            )}
            style={
              isOverlay ? { color: onAccentMutedForegroundColor } : undefined
            }
          >
            @{username}
          </span>
        </span>
      </span>

      <span
        className={cn(
          'h-6 w-px shrink-0',
          isOverlay ? 'opacity-25' : 'bg-border'
        )}
        style={
          isOverlay
            ? { backgroundColor: onAccentMutedForegroundColor }
            : undefined
        }
      />

      {status === 'error' || (status === 'success' && !hasAnyRating) ? (
        <span
          className={cn(
            'flex-1 text-center text-xs',
            !isOverlay && 'text-muted-foreground'
          )}
          style={
            isOverlay ? { color: onAccentMutedForegroundColor } : undefined
          }
        >
          View Profile
        </span>
      ) : (
        <span className="flex flex-1 items-center justify-around gap-2.5 sm:gap-3.5">
          {STAT_ITEMS.map(({ key, label }) => {
            const value = ratings?.[key];
            return (
              <span
                key={key}
                className="flex flex-col items-center leading-tight"
              >
                <span
                  className={cn(
                    'text-[9px] uppercase tracking-wider',
                    !isOverlay && 'text-muted-foreground'
                  )}
                  style={
                    isOverlay
                      ? { color: onAccentMutedForegroundColor }
                      : undefined
                  }
                >
                  {label}
                </span>
                {status === 'loading' ? (
                  <span
                    className={cn(
                      'mt-0.5 inline-block h-3.5 w-8 animate-pulse rounded',
                      isOverlay ? 'opacity-25' : 'bg-muted'
                    )}
                    style={
                      isOverlay
                        ? { backgroundColor: onAccentMutedForegroundColor }
                        : undefined
                    }
                  />
                ) : (
                  <span className="text-xs font-semibold tabular-nums">
                    {value ?? '—'}
                  </span>
                )}
              </span>
            );
          })}
        </span>
      )}

      <ArrowUpRight
        className={cn(
          'h-4 w-4 shrink-0',
          !isOverlay && 'text-muted-foreground',
          isOverlay &&
            'transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
        )}
        style={isOverlay ? { color: onAccentMutedForegroundColor } : undefined}
      />
    </>
  );

  return (
    <a
      ref={containerRef}
      href={profileUrl}
      aria-label={ariaLabel}
      target={openInNewTab ? '_blank' : undefined}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      style={
        {
          '--chess-accent': accentColor,
          '--tw-ring-color': accentColor,
        } as React.CSSProperties
      }
      className={cn(
        'group relative inline-flex w-full max-w-[350px] cursor-pointer overflow-hidden rounded-full border border-white/15 font-mono transition-colors duration-500 hover:border-[var(--chess-accent)] focus-visible:border-[var(--chess-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className
      )}
    >
      {/* Base layer */}
      <span className="flex w-full items-center gap-3 bg-card/80 px-4 py-2.5 text-card-foreground/85 sm:px-5">
        {renderStripContent(false)}
      </span>

      {/* Overlay layer (GSAP circular reveal matching AnimatedProfileCard & PortfolioLinkButton) */}
      <span
        ref={overlayRef}
        aria-hidden="true"
        style={{
          backgroundColor: accentColor,
          color: onAccentForegroundColor,
        }}
        className="pointer-events-none absolute inset-0 flex w-full items-center gap-3 px-4 py-2.5 sm:px-5"
      >
        {renderStripContent(true)}
      </span>
    </a>
  );
}
