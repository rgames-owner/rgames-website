import type { Metadata } from 'next';
import HunterTowerAccountDeletionPage from '@/components/HunterTowerAccountDeletionPage';

export const metadata: Metadata = {
  title: 'Hunter Tower Account and Data Deletion | R GAMES',
  description: 'Request deletion of your Hunter Tower game account and associated data by emailing R Games customer support.',
};

export default function HunterTowerAccountDeletionRoute() {
  return <HunterTowerAccountDeletionPage />;
}
