import type { Metadata } from 'next';
import BlogPostPage from '../blog/[slug]/page';

export const metadata: Metadata = {
  title: 'Fantasy Cricket Tips for Beginners: Team Selection Basics | Bet Vault',
  description:
    'Master fantasy cricket team selection for IPL matches. Learn the 100-credit roster rules, why role volume beats star names, pitch & dew strategies, all-rounder balance, and 2x Captain multipliers.',
  keywords: [
    'fantasy cricket tips for beginners',
    'ipl fantasy team selection basics',
    'how to pick fantasy cricket team',
    '100 credit fantasy cricket rules',
    'captain vice captain selection fantasy cricket',
    'ipl impact player fantasy rule',
    'betvault cricket fantasy guide',
  ],
  openGraph: {
    title: 'Fantasy Cricket Tips for Beginners: Master Team Selection Basics in IPL Cricket',
    description:
      'Build smarter 11-player fantasy squads within the 100-credit cap using role volume, post-toss adjustments, venue pitch reads, and multiplier strategy.',
    url: 'https://betvaultcricket.com/fantasy-cricket-tips-beginners-team-selection-basics',
  },
};

const SLUG = 'fantasy-cricket-tips-beginners-team-selection-basics';

export default async function FantasyCricketTipsPage() {
  return BlogPostPage({ params: Promise.resolve({ slug: SLUG }) });
}
