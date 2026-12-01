import type { Metadata } from 'next';
import BlogPostPage from '../blog/[slug]/page';

export const metadata: Metadata = {
  title: 'Toss Impact in T20: Does Winning the Toss Really Matter? | Bet Vault',
  description:
    'Does winning the toss actually win T20 matches? Explore global 51% win rates, the 2021 vs 2024 T20 World Cup contrast, Indian evening dew, soil types, and how the IPL Impact Player rule reshaped toss tactics.',
  keywords: [
    'toss impact in t20',
    'does winning the toss matter in cricket',
    'ipl toss win percentage',
    'dew factor in ipl cricket',
    'impact player rule toss impact',
    'red soil vs black soil cricket pitch',
    'betvault cricket strategy',
  ],
  openGraph: {
    title: 'Toss Impact in T20: Does Winning the Toss Really Matter?',
    description:
      'Analyze the data behind the T20 coin toss—from global 51% win rates and UAE dew extremes to red vs. black soil pitches and IPL Impact Player totals.',
    url: 'https://betvaultcricket.com/toss-impact-in-t20-does-winning-the-toss-matter',
    images: ['/blog/toss-impact-in-t20.jpg'],
  },
};

const SLUG = 'toss-impact-in-t20-does-winning-the-toss-matter';

export default async function TossImpactPage() {
  return BlogPostPage({ params: Promise.resolve({ slug: SLUG }) });
}
