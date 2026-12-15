import type { PatchNoteEntry } from '../types';

// Web headlines live outside the generated in-game archive so syncs preserve them.
export const patchSummaries: Partial<Record<string, PatchNoteEntry['body']>> = {
  '1.2.0': {
    ko: '속성타워 7종과 주간 랭킹, S등급 헌터 추가',
    en: '7 elemental towers, weekly rankings and Grade S Hunters',
  },
  '1.1.10': {
    ko: '특수강화 초기화 시 75% 환급, 펫 프리셋 추가',
    en: '75% refund on Special Enhancement resets, pet presets',
  },
  '1.1.9': {
    ko: '계승자 전직 6종, 펫 30종, 강화던전 추가',
    en: '6 Successor classes, 30 pets and the Enhancement Dungeon',
  },
  '1.1.8': {
    ko: '선물 우편함과 엘릭서 던전 주간 순위 보상 추가',
    en: 'Gift mailbox and weekly Elixir Dungeon ranking rewards',
  },
  '1.1.7': {
    ko: '엘릭서 던전, 초보자 계승 부스트, 7일 출석 추가',
    en: 'Elixir Dungeon, beginner Succession boost and 7-day check-in',
  },
  '1.1.6': {
    ko: '일일 던전, 원정대, 월드 채팅, 장비 강화 추가',
    en: 'Daily Dungeons, Expeditions, world chat and equipment upgrades',
  },
  '1.1.5': {
    ko: '스킬 자동 사용과 자동 강화 추가',
    en: 'Automatic skill use and upgrades',
  },
  '1.1.4': {
    ko: '공용 장비와 자동화 유물 추가, 마일리지 소급 안내',
    en: 'Shared equipment, automation relics and a Mileage notice',
  },
  '1.1.3': {
    ko: '앱 강제 종료 긴급 수정',
    en: 'Emergency fix for app crashes',
  },
  '1.1.2': {
    ko: '오프라인 자동 등반, 마일리지 상점, 유물 10종 추가',
    en: 'Offline climbing, Mileage Shop and 10 new relics',
  },
  '1.1.1': {
    ko: '광고 중 배경음 오류 수정, 후반 밸런스 조정',
    en: 'Ad audio fix and late-game balance changes',
  },
  '1.1.0': {
    ko: '명예 랭킹과 몬스터 도감 추가, 계승 횟수만 초기화',
    en: 'Honor Rankings and Monster Codex. Only Succession counts reset.',
  },
  '1.0.9': {
    ko: 'Google Play 인앱 업데이트 추가, 앱 안정성 개선',
    en: 'Google Play in-app updates and stability fixes',
  },
  '1.0.8': {
    ko: '절전 모드 추가, 발열과 성능 개선',
    en: 'Sleep Mode, reduced heat and better performance',
  },
  '1.0.7': {
    ko: '계정 연동, 클라우드 저장, 유물 일괄 강화 추가',
    en: 'Account linking, cloud saves and bulk relic upgrades',
  },
  '1.0.6': {
    ko: '전투 성능 개선, 헌터 공명 보너스 추가',
    en: 'Smoother battles and Hunter resonance bonuses',
  },
  '1.0.5': {
    ko: '유물 17종 추가, 헌터 정보 확대',
    en: '17 new relics and more Hunter stats',
  },
  '1.0.4': {
    ko: '흡혈 패시브 추가, 로딩 시간 단축',
    en: 'Lifesteal passive and faster loading',
  },
  '1.0.3': {
    ko: '신규 유물과 상품별 획득 확률표 추가',
    en: 'New relics and detailed item drop rates',
  },
  '1.0.2': {
    ko: '계승자 오류 수정, 결제 안정성 개선',
    en: 'Successor fixes and more reliable purchases',
  },
  '1.0.1': {
    ko: '튜토리얼 진행 오류 수정, 광고 안내 개선',
    en: 'Tutorial progression fix and clearer ad instructions',
  },
  '1.0.0': { ko: '헌터 타워 정식 출시', en: 'Hunter Tower launch' },
};
