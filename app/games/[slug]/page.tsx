import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getHomeGames } from '@/lib/home-games';
import GamePage from '@/components/GamePage';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getHomeGames().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = getHomeGames().find((entry) => entry.slug === slug);
  if (!game) notFound();
  const title = game.title + ' | R GAMES';
  const description = game.copy.en.description;
  const url = '/games/' + slug;
  return {
    title, description, alternates: { canonical: url },
    openGraph: { title, description, url, images: [game.poster ?? game.cover] },
  };
}

export default async function GameRoute({ params }: Props) {
  const { slug } = await params;
  const games = getHomeGames();
  const index = games.findIndex((game) => game.slug === slug);
  if (index < 0) notFound();
  const next = games.length > 1 ? games[(index + 1) % games.length] : null;
  return <GamePage game={games[index]} nextGame={next && {
    slug: next.slug, title: next.title, koreanTitle: next.koreanTitle, cover: next.cover,
  }} />;
}
