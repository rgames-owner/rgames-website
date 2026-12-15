import { getGame } from './games';
import { patchHeadline } from './games/types';
import type { Lang } from './i18n';

type GameCopy = {
  genre: string;
  description: string;
  features?: { title: string; description: string }[];
};

type Store = { name: string; href: string };
type Listing = {
  slug: string;
  title: string;
  koreanTitle: string;
  cover: string;
  accent: 'gold' | 'sky';
  copy: Record<Lang, GameCopy>;
  poster?: string;
  screenshots?: Record<Lang, string[]>;
} & (
  | { status: 'upcoming'; registrationUrl?: string }
  | { status: 'live'; stores: [Store, ...Store[]] }
);

function towerScreens(lang: Lang) {
  return [
    '2-tower', '3-successor', '4-hunter', '5-relic', '6-auto-battle',
    '7-reward', '8-ranking', '9-download', '1-main',
  ].map((name) => '/hunter-tower/screenshots/' + name + '-' + lang + '.png');
}

// Display order controls the entrances and the next-game link on detail pages.
const listings: [Listing, ...Listing[]] = [
  {
    slug: 'kings-pair',
    title: 'King’s Pair',
    koreanTitle: '킹스페어',
    cover: '/kings-pair/cover.webp',
    poster: '/kings-pair/poster.webp',
    accent: 'gold',
    status: 'upcoming',
    copy: {
      ko: {
        genre: '카드 전략 디펜스',
        description: '다섯 장의 카드로 영웅을 소환하세요. 지금 가진 원페어로 승부할까요? 카드를 다시 뽑아 더 높은 족보를 노릴까요?',
        features: [
          { title: '다시 뽑기', description: '원하는 카드는 남겨 두고 나머지만 다시 뽑아 족보를 완성하세요.' },
          { title: '영웅 소환', description: '가장 많은 문양이 영웅의 역할을, 완성한 족보가 영웅의 능력을 결정합니다.' },
          { title: '승급', description: '같은 영웅을 두 번 소환했다면 승급 단계를 맞춰 하나로 합쳐 보세요.' },
        ],
      },
      en: {
        genre: 'Card strategy defense',
        description: 'Summon heroes with a five-card hand. Keep a pair or draw for a stronger hand? Every choice changes how you defend.',
        features: [
          { title: 'Redraw', description: 'Hold the cards you want and redraw the rest to improve your hand.' },
          { title: 'Summon', description: 'The most common suit determines your hero’s role. Your poker hand determines their abilities.' },
          { title: 'Promote', description: 'Combine two copies of the same hero at the same rank to make them stronger.' },
        ],
      },
    },
  },
  {
    slug: 'hunter-tower',
    title: 'Hunter Tower',
    koreanTitle: '헌터 타워',
    cover: '/hunter-tower/cover.webp',
    accent: 'sky',
    status: 'live',
    stores: [
      { name: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.rgames.huntertower' },
      { name: 'ONE store', href: 'https://m.onestore.co.kr/v2/ko-kr/app/0001006140' },
      { name: 'App Store', href: 'https://apps.apple.com/app/hunter-tower-offline-idle-rpg/id6791432040' },
    ],
    screenshots: { ko: towerScreens('ko'), en: towerScreens('en') },
    copy: {
      ko: {
        genre: '방치형 타워 RPG',
        description: '헌터들이 자동으로 탑을 오르며 몬스터를 물리치는 2D 방치형 타워 클라이밍 RPG. 승급과 유물, 프레스티지로 매 회차가 더 빠르고 강해집니다. 오프라인 보상으로 자리를 비워도 성장은 계속됩니다.',
        features: [
          { title: '자동 등반', description: '헌터들이 층마다 몬스터를 처치하며 스스로 탑을 오릅니다.' },
          { title: '9단계 승급', description: 'F부터 O 등급까지, 엘릭서로 헌터를 승급시켜 강해지세요.' },
          { title: '프레스티지 & 유물', description: '환생으로 엘릭서와 소울스톤을 얻고, 유물로 다음 회차를 가속하세요.' },
        ],
      },
      en: {
        genre: 'Idle tower RPG',
        description: 'A 2D idle tower-climbing RPG where hunters automatically climb floors and defeat monsters. Promote hunters, collect relics, and use Succession to make each climb faster. Offline rewards keep you growing while you are away.',
        features: [
          { title: 'Auto climb', description: 'Hunters defeat monsters on each floor and climb upward on their own.' },
          { title: '9-rank promotion', description: 'Promote hunters from F all the way to O rank with Elixir.' },
          { title: 'Succession & Relics', description: 'Use Succession to earn Elixir and Soul Stones. Relics speed up your next climb.' },
        ],
      },
    },
  },
];

// Resolve the optional document routes at export time. Do not send policy bodies to the home client.
export function getHomeGames() {
  const slugs = new Set<string>();
  return listings.map((listing) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(listing.slug) || slugs.has(listing.slug)) {
      throw new Error('Invalid or duplicate homepage game slug: ' + listing.slug);
    }
    slugs.add(listing.slug);
    const game = getGame(listing.slug);
    const resources = [];
    if (game?.slug === listing.slug && listing.status === 'live') {
      const base = '/games/' + game.slug;
      if (game.support) resources.push({ label: 'footSupport' as const, href: base + '/support' });
      if (game.patchNotes) resources.push({ label: 'footPatchNotes' as const, href: base + '/patch-notes' });
      resources.push(
        { label: 'footPrivacy' as const, href: base + '/privacy' },
        { label: 'footTerms' as const, href: base + '/terms' },
      );
    }
    const newest = game?.patchNotes?.entries[0];
    const latestPatch = newest && {
      version: newest.version,
      ko: patchHeadline(newest, 'ko'),
      en: patchHeadline(newest, 'en'),
    };
    return { ...listing, resources, latestPatch };
  });
}

export type HomeGame = ReturnType<typeof getHomeGames>[number];
