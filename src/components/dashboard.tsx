'use client';

import * as React from 'react';
import { ArrowLeft } from 'lucide-react';
import profileImg from '@/assets/images/profile.jpeg';
import {
  AnimatedProfileCard,
  ProfileCardContent,
  type SocialLink,
} from '@/components/ui/animated-profile-card';
import { ChessStatsPill } from '@/components/ui/chess-stats-pill';
import { PortfolioLinkButton } from '@/components/ui/portfolio-link-button';

// Ganti URL ini dengan link portofolio asli Anda
const PORTFOLIO_URL = 'https://sofyan.site/portfolio';
const CHESS_USERNAME = 'AchmdSofyan';

// --- Helper Data & Icons ---
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const cardData = {
  avatarSrc: profileImg,
  avatarFallback: 'AS',
  name: 'Achmad Sofyan Pratama',
  location: 'Gresik, Indonesia',
  bio: 'Software Engineer | Web Developer | Open Source Enthusiast',
  socials: [
    {
      id: 'github',
      url: 'https://github.com/Sofyanfyan',
      label: 'GitHub',
      icon: <GithubIcon className="h-5 w-5" />,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://instagram.com/fyanssssss',
      icon: <InstagramIcon className="h-5 w-5" />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/achmad-sofyan-pratama',
      icon: <LinkedinIcon className="h-5 w-5" />,
    },
  ] as SocialLink[],
};

interface DashboardProps {
  onBack?: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  return (
    <main className="relative flex min-h-screen min-h-dvh w-full flex-col items-center justify-center bg-transparent p-4">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="mb-8 inline-flex cursor-pointer items-center gap-2 font-mono text-sm text-white/70 transition-colors hover:text-[#00ff88]"
        >
          <ArrowLeft className="h-4 w-4" />
          back
        </button>
      )}
      <AnimatedProfileCard
        accentColor="#e0f2fe"
        onAccentForegroundColor="#0f172a"
        onAccentMutedForegroundColor="#475569"
        baseCard={
          <ProfileCardContent {...cardData} variant="default" showAvatar={false} />
        }
        overlayCard={
          <ProfileCardContent
            {...cardData}
            variant="on-accent"
            showAvatar={true}
            cardStyle={{ backgroundColor: 'var(--accent-color)' }}
          />
        }
      />
      <PortfolioLinkButton
        href={PORTFOLIO_URL}
        label="View Portfolio"
        openInNewTab
        accentColor="#e0f2fe"
        onAccentForegroundColor="#0f172a"
        onAccentMutedForegroundColor="#475569"
        className="mt-6"
      />
      <section
        aria-label="Off the clock"
        className="mt-8 flex w-full max-w-[350px] flex-col items-center gap-3"
      >
        <div className="flex w-full items-center gap-3 px-2">
          <span className="h-px flex-1 bg-white/10" />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
            off the clock
          </span>
          <span className="h-px flex-1 bg-white/10" />
        </div>
        <ChessStatsPill
          username={CHESS_USERNAME}
          openInNewTab
          accentColor="#81b64c"
          onAccentForegroundColor="#0a1204"
          onAccentMutedForegroundColor="#1b2e0c"
        />
      </section>
    </main>
  );
}
