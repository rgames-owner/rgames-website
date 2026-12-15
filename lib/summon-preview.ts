// Fixed teaching hand. These two sets contain no straights, flushes or wild cards.
const priority = ['sun', 'moon', 'rose', 'sword'] as const;
export type Suit = typeof priority[number];
type Card = { rank: number; suit: Suit };

export const opening: Card[] = [
  { rank: 9, suit: 'moon' }, { rank: 9, suit: 'sword' }, { rank: 4, suit: 'moon' },
  { rank: 11, suit: 'moon' }, { rank: 2, suit: 'rose' },
];
const draw: Card[] = [
  { rank: 9, suit: 'sun' }, { rank: 11, suit: 'sword' }, { rank: 11, suit: 'rose' },
  { rank: 8, suit: 'sun' }, { rank: 4, suit: 'sword' },
];

export function redraw(held: number[]) {
  let next = 0;
  return opening.map((card, index) => held.includes(index) ? card : draw[next++]);
}

function leadingSuit(cards: Card[]) {
  const ranks = (suit: Suit) => cards.filter(c => c.suit === suit).map(c => c.rank).sort((a, b) => b - a);
  // Stable sort retains house priority when the counts and all ranks match.
  const [first, second] = [...priority].sort((a, b) => {
    const left = ranks(a);
    const right = ranks(b);
    if (left.length !== right.length) return right.length - left.length;
    for (let i = 0; i < left.length; i++) {
      if (right[i] !== left[i]) return right[i] - left[i];
    }
    return 0;
  });
  return { suit: first, tied: ranks(first).length === ranks(second).length };
}

export function preview(cards: Card[]) {
  const counts = new Map<number, number>();
  for (const card of cards) counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1);
  const [first, second] = [...counts.values()].sort((a, b) => b - a);
  const hand = first === 3 ? (second === 2 ? 'fullHouse' : 'three') :
    first === 2 ? (second === 2 ? 'twoPair' : 'pair') : 'high';
  return { ...leadingSuit(cards), hand } as const;
}
