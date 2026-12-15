import Home from '@/components/Home';
import { getHomeGames } from '@/lib/home-games';

export default function Page() {
  return <Home games={getHomeGames()} />;
}
