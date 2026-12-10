import type { Metadata } from 'next';
import BlogPostPage from '../blog/[slug]/page';

export const metadata: Metadata = {
  title: 'IPL Points Table Explained: How NRR & Playoff Qualification Work | Bet Vault',
  description:
    'Complete guide to the IPL Points Table, Net Run Rate (NRR) formula, BCCI tie-breaker hierarchy (Section 16.10), all-out rule, Super Over exclusions, and DLS adjustments for playoff qualification.',
  keywords: [
    'ipl points table explained',
    'how net run rate works in ipl',
    'ipl playoff qualification rules',
    'ipl nrr calculation formula',
    'bcci section 16.10 tie breaker',
    'all out rule nrr ipl',
    'betvault cricket ipl guide',
  ],
  openGraph: {
    title: 'IPL Points Table Explained: How Net Run Rate (NRR) and Playoff Qualification Work',
    description:
      'Learn how the 10-team IPL points system, cumulative NRR math, Super Over rules, DLS par targets, and official BCCI tie-breakers determine playoff berths.',
    url: 'https://betvaultcricket.com/ipl-points-table-nrr-qualification-explained',
    images: ['/blog/ipl-points-table-nrr-qualification.jpg'],
  },
};

const SLUG = 'ipl-points-table-nrr-qualification-explained';

export default async function IplPointsTablePage() {
  return BlogPostPage({ params: Promise.resolve({ slug: SLUG }) });
}
