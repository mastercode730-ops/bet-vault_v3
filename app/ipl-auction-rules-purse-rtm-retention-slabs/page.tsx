import type { Metadata } from 'next';
import BlogPostPage from '../blog/[slug]/page';

export const metadata: Metadata = {
  title: 'IPL Auction Rules Explained: Purse, RTM, Retention & Slabs | Bet Vault',
  description:
    'Complete guide to BCCI IPL auction rules for the 2025–2027 cycle. Learn the ₹120 crore salary purse, 75% spending floor, retention deduction slabs, uncapped player rules, updated RTM counter-bidding, and base-price increments.',
  keywords: [
    'ipl auction rules',
    'ipl retention slabs 120 crore purse',
    'how rtm works in ipl auction',
    'ipl mega auction vs mini auction',
    'ipl uncapped player retention rule',
    'ipl base price slabs',
    'betvault cricket ipl rules',
  ],
  openGraph: {
    title: 'IPL Auction Rules Explained: Purse, RTM, Retention and Slabs',
    description:
      'Break down the BCCI ₹120 crore purse, mandatory retention slabs, uncapped player loophole, updated RTM counter-bidding, and base-price increments.',
    url: 'https://betvaultcricket.com/ipl-auction-rules-purse-rtm-retention-slabs',
    images: ['/blog/ipl-auction-rules-guide.jpg'],
  },
};

const SLUG = 'ipl-auction-rules-purse-rtm-retention-slabs';

export default async function IplAuctionRulesPage() {
  return BlogPostPage({ params: Promise.resolve({ slug: SLUG }) });
}
