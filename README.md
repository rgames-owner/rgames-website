# R Games Website

알 게임즈(R Games) 공식 랜딩 페이지 — Next.js (App Router, TypeScript).

게임 소개와 다운로드, 회사 정보, 문의, 게임별 정책과 패치노트를 한국어와 영어로 제공합니다.

## 시작하기

```bash
# 이 폴더를 ~/Game/R Games Website 로 이동한 뒤:
cd ~/Game/"R Games Website"
npm install
npm run dev
```

http://localhost:3000 에서 확인.

## 배포 (Cloudflare Pages)

GitHub 저장소를 Cloudflare Pages에 연결한 뒤 다음 빌드 설정을 사용합니다.

- Build command: `npm run build`
- Build output directory: `out`
- Custom domain: `rgames.co.kr`

`main` 브랜치에 push하면 자동으로 다시 배포됩니다.

## 구조

- `app/page.tsx` — 홈 (게임 선택 / 회사 정보 / 문의)
- `app/games/[slug]/page.tsx` — 게임별 독립 소개 페이지와 공유 메타데이터
- `components/World.tsx` — 홈과 게임별 첫 화면이 공유하는 표지, 게임명, 구분선과 화살표
- `app/privacy/page.tsx` — 회사 개인정보처리방침 (한/영)
- `app/terms/page.tsx` — 회사 이용약관 (한/영)
- `app/games/[slug]/privacy` · `terms` · `patch-notes` — 게임별 정책·패치노트
- `app/games/[slug]/support` — 게임별 고객지원
- `lib/i18n.ts` — 사이트 공통 텍스트·회사 정보
- `lib/home-games.ts` — 홈에 표시하는 게임, 노출 순서, 출시 상태, 소개와 스토어 링크
- `lib/games/` — 게임별 정책·패치노트 데이터
- `components/` — Header(언어 토글), Footer, Home, Policy / PatchNotes 페이지
- `scripts/sync-hunter-tower-patch-notes.mjs` — 인게임 패치노트 동기화
- `public/logo.png` — 회사 로고

## 홈에 게임 추가하기

1. `public/<slug>/cover.webp`에 표지 이미지를 넣습니다. 화면 비율에 따라 양옆 또는 위아래가 잘리므로 주요 피사체를 가운데 둡니다.
2. `lib/home-games.ts`의 `listings`에 킹스페어 항목을 복사하고 식별자, 제목, 표지, 강조색, 한국어와 영어 소개를 바꿉니다. `slug`는 다른 게임과 겹치지 않는 영문 소문자·숫자·하이픈 조합입니다. 공유용 `poster`가 없으면 표지를 사용합니다.
3. 출시 전에는 `status: 'upcoming'`으로 둡니다. 사전예약이 열리면 `registrationUrl`에 공식 예약 주소를 넣습니다. 출시하면 `registrationUrl`을 지우고 `status: 'live'`와 실제 스토어 이름 및 URL 목록인 `stores`를 지정합니다.
4. 게임별 문서를 제공하려면 같은 식별자로 `lib/games/types.ts`와 `lib/games.ts`에 게임과 정책을 등록합니다. 출시된 게임에는 등록한 문서에 따라 약관, 개인정보처리방침, 지원, 패치노트 링크가 자동으로 붙습니다.
5. `npm run build` 후 홈과 `/games/<slug>`에서 언어별 표지, 소개, 다운로드 링크를 확인합니다. 기존 `/#game-<slug>` 링크도 새 페이지로 이동합니다.

배열 순서가 표지와 다음 게임 링크의 순서입니다. 넓은 화면에서 2편은 양쪽에, 3편은 한 줄에, 4편부터는 줄마다 2~3편씩 배치합니다. 모바일은 세로로 이어집니다. 새 게임에는 기본 소개 페이지가 자동 생성됩니다. 전용 구성이 필요하면 `components/GamePage.tsx`에 해당 게임 컴포넌트를 연결합니다.

## 게임별 페이지

- `/games/kings-pair`에서는 세계관, 카드 소환 예시, 가문별 영웅과 사전예약 소식을 제공합니다. 예약 주소가 비어 있으면 공식 SNS로 안내합니다. `lib/summon-preview.ts`는 규칙을 설명하는 고정 예시입니다. 두 장의 9를 남기면 풀하우스가 완성됩니다.
- `/games/hunter-tower`에서는 스토어 세 곳과 성장 시스템, 언어별 갤러리, 지원 문서로 연결합니다. 갤러리는 WebP 미리보기와 확대용 PNG를 같은 이름으로 관리합니다.
- [킹덤 러시](https://kingdomrush.com/kingdom-rush)의 영웅별 능력 소개, [쿠키런 오븐스매시](https://game.devsisters.com/ko/ovensmash/)의 게임 시스템 구성, [클래시 로얄](https://supercell.com/en/games/clashroyale/)의 다운로드 동선을 참고했습니다.

## Hunter Tower 패치노트 동기화

인게임 로컬라이즈(`UI.csv`) + `PatchNoteTable.asset`에서 한/영 패치노트를 가져와
`lib/games/hunter-tower/patch-notes.generated.ts`를 생성합니다.

```bash
# 기본 경로: ../Hunter_Tower/... (이 레포와 형제 폴더일 때)
npm run sync:patch-notes

# 경로가 다르면:
HT_UI_CSV=/path/to/UI.csv \
HT_PATCH_NOTE_TABLE=/path/to/PatchNoteTable.asset \
npm run sync:patch-notes
```

헌터타워 상세 페이지 하단의 **패치노트**에서 `/games/hunter-tower/patch-notes`로 이동합니다.
게임 패치 배포 후 동기화하고 `lib/games/hunter-tower/patch-summaries.ts`에 해당 버전의 한·영 요약을 한 줄씩 추가합니다.
메인 소식과 패치노트 목록은 요약을 공유하며, 요약이 없으면 원문의 첫 줄을 사용합니다. 버전별 항목을 펼치면 원문을 읽을 수 있습니다.

## 수정 포인트

- 시행일 변경 시 `lib/i18n.ts`의 `privacyEffectiveDate`, `termsEffectiveDate` 및 해당 정책 마지막 조항을 수정합니다.
- 패치노트 갱신은 위 동기화 절차를 따르고 생성 파일과 요약을 함께 반영합니다.
