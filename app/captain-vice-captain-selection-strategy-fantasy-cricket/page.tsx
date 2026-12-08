import type { Metadata } from 'next';
import BlogPostPage from '../blog/[slug]/page';

export const metadata: Metadata = {
  title: 'Captain & Vice-Captain Selection Strategy in Fantasy Cricket | Bet Vault',
  description:
    'Master Captain (2x) and Vice-Captain (1.5x) selection in fantasy cricket. Data-backed strategies by format (T20, ODI, Test), pitch & toss reading, IPL Impact Player adjustments, and small vs. grand league risk.',
  keywords: [
    'captain and vice captain selection strategy fantasy cricket',
    'fantasy cricket captain tips',
    '2x 1.5x multiplier strategy ipl',
    'grand league captain selection cricket',
    'fantasy cricket all rounder captain',
    'impact player rule fantasy captain',
    'betvault cricket fantasy strategy',
  ],
  openGraph: {
    title: 'Captain and Vice-Captain Selection Strategy in Fantasy Cricket: A Data-Backed Guide',
    description:
      'Your Captain (2x) and Vice-Captain (1.5x) drive 28% of team multiplier capacity. Learn format-specific archetypes, pitch adjustments, and grand league leverage.',
    url: 'https://betvaultcricket.com/captain-vice-captain-selection-strategy-fantasy-cricket',
    images: ['/blog/captain-vice-captain-strategy.jpg'],
  },
};

const SLUG = 'captain-vice-captain-selection-strategy-fantasy-cricket';

export default async function CaptainViceCaptainStrategyPage() {
  return BlogPostPage({ params: Promise.resolve({ slug: SLUG }) });
}
