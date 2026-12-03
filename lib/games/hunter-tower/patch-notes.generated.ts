/* AUTO-GENERATED — do not edit by hand.
 * Run: npm run sync:patch-notes
 * Generated: 2026-12-03T10:48:59.684Z
 * Sources:
 *   ../Hunter_Tower/Assets/Project/Localization/Tables/UI.csv
 *   ../Hunter_Tower/Assets/Project/ScriptableObjects/Data/PatchNoteTable.asset
 */
import type { GamePatchNotes } from '@/lib/games/types';

export const hunterTowerPatchNotes: GamePatchNotes = {
  title: { ko: "업데이트 내역", en: "Update History" },
  entries: [
    {
      version: "1.2.0",
      body: {
        ko: "• 도전 메뉴의 경쟁전에 속성타워가 열립니다. 일곱 속성의 탑에 헌터와 계승자를 배치하고, 10층마다 등장하는 보스를 돌파해 500층에 도전하세요.\n• 카드 100종 중 최대 6종으로 덱을 구성하세요. 카드 선택을 미뤄도 되고, 자리를 비운 동안에는 마지막으로 플레이한 탑에 골드와 경험치가 쌓입니다.\n• 매주 한 속성을 골라 최고층 순위에 도전하세요. 같은 층이면 먼저 기록을 제출한 사람이 앞섭니다. 주간 순위에 따라 속성석과 시간 단축권을 우편으로 받습니다.\n• 헌터와 계승자에게 속성을 부여하고 속성석으로 강화할 수 있습니다. 도감의 속성 탭에서 본편에 적용되는 보너스를 확인하세요.\n• 헌터를 S등급까지 강화할 수 있습니다. S등급 헌터에게 전용 외형과 공격 모션을 추가했습니다.\n• 설정에 특수강화 초기화 잠금을 추가했습니다. 7일 출석 보상은 메뉴에서 원하는 때에 열어 받을 수 있습니다.\n• 합체, 전투, 강화, 제작 효과음을 새롭게 바꿨습니다.\n• 여러 문제를 수정했습니다.",
        en: "• Find the new Elemental Tower under Competitive in the Challenge menu. Deploy your Hunters and Successor across seven elemental towers, face a boss every 10 floors, and climb to floor 500.\n• Build a deck with up to 6 of the 100 card types. You can choose your cards later. While you’re away, the last tower you played earns Gold and EXP.\n• Choose one element each week and compete to reach the highest floor. When players tie, the first to submit that floor ranks higher. Your weekly rank earns you Element Stones and Time Reduction Tickets by mail.\n• Assign elements to Hunters and your Successor, then strengthen those elements with Element Stones. The Elements tab in the Codex shows which bonuses apply in the main game.\n• Hunters can now reach Grade S. Grade S Hunters have unique appearances and attack animations.\n• You can now lock Special Enhancement resets in Settings. Open 7-Day Check-in from the menu to claim your rewards when you choose.\n• Updated the sound effects for merging, combat, enhancement, and crafting.\n• Fixed various issues.",
      },
    },
    {
      version: "1.1.10",
      body: {
        ko: "• 헌터와 계승자의 특수강화를 한 번에 여러 단계 올릴 수 있습니다. 무료 초기화 시 강화 비용의 75%를 소울스톤으로 돌려받습니다. 소수점은 버리며, 지출 기록이 없는 기존 강화는 현재 할인율로 계산합니다.\n• 헌터와 계승자의 특수강화에서 공격속도 상한을 초과한 레벨은 공격력을, 이동속도 상한을 초과한 레벨은 생명력을 각각 레벨당 0.5% × 특수강화 효과 배율만큼 높입니다.\n• 일일·강화던전 클리어와 소탕 시 단계당 소울스톤 3개를 지급합니다. 장비의 도전 보너스는 별도로 더하며, 결과 화면에서 기본 보상과 추가 보상을 확인할 수 있습니다.\n• 스마트 자동강화에서 골드 자동강화와 ‘계승 후 장비 자동 장착’을 켜면 계승 전 공용 장비 배치를 복원합니다.\n• 계승자 자동 소환 위치를 최고 도달층보다 지정한 층수만큼 낮게 설정할 수 있습니다. 자동화 유물 표기를 +0~+9로 통일했습니다.\n• 도감 첫 화면에 일반 몬스터 처치 골드 증가율을 추가했습니다. 축약된 숫자를 누르면 현재 언어의 단위로 표시됩니다.\n• 펫 편성이 통합 프리셋에 포함되어 타워·강화던전·방치 보상이 각각 지정한 프리셋의 펫을 사용합니다.\n• 펫 상세 화면을 성장·편성·미리보기 탭으로 개편했습니다. 미리보기에서는 펫 결정을 쓰지 않고 레벨업·진화·초월 결과를 확인할 수 있습니다.\n• 펫 미믹의 보조 효과를 골드로, 리자드맨의 보조 효과를 생명력으로 바꿨습니다.\n• AUTO 설정에서 액티브 스킬마다 자동 사용을 따로 켜고 끌 수 있습니다.\n• 이번 런 직업이 아크면 일일 던전 평일에도 계승자가 출전하고, 소환될 때 25% 확률로 각성, 5% 확률로 초월 계승자가 나옵니다(해금한 경우).\n• 장비를 장착하지 않은 부위도 특수옵션을 변경하고 효과를 받을 수 있습니다.\n• 원정 출발 전에 단축된 소요 시간을 확인할 수 있습니다.\n• 도감 수집 보상을 조정했습니다. 장비는 묶음을 모두 모으지 않아도 모은 만큼 수집 점수를 받습니다.\n• 전직·펫·스마트 자동강화·원정 가이드를 추가하고 장비·헌터·계승자 가이드를 보완했습니다.\n• 태블릿·폴더블 등 넓은 화면에서 강화던전 버튼이 가려지던 문제를 수정했습니다.\n• 여러 문제를 수정했습니다.",
        en: "• Upgrade multiple Special Enhancement levels at once or reset a Hunter’s or Successor’s Special Enhancements for free. Resets refund 75% of Soul Stones spent, rounded down; existing enhancements without spending records use the current discount.\n• For Hunters and Successors, Each Special Enhancement level beyond the Attack Speed cap increases ATK, and each level beyond the Move Speed cap increases HP, by 0.5% × the Special Enhancement effect multiplier.\n• Daily and Enhancement Dungeon clears and sweeps grant 3 Soul Stones per stage. Equipment Challenge bonuses are added separately; results show base and bonus rewards.\n• In Smart Auto-Upgrade, enable Gold level upgrades and “Restore equipment after prestige” to restore your shared equipment assignments from before Succession.\n• Successor Auto-Summon can select a floor a set number below your highest reached floor. Automation relic levels now use +0 to +9.\n• The Codex home screen shows the Gold gain bonus from defeating normal monsters. Tap an abbreviated number to see it in the units of your current language.\n• Pet formations are now part of Unified Presets: the Tower, Enhancement Dungeon and Idle rewards each use the pets of their assigned preset.\n• The pet details screen now has Growth, Formation and Preview tabs. Preview shows Level Up, Evolve and Transcend results without spending Pet Crystals.\n• The Mimic pet's Sub effect is now Gold, and the Lizardman pet's Sub effect is now HP.\n• In AUTO Settings, you can turn automatic use on or off for each Active Skill.\n• If your current run job is Arc, a Successor also joins the Daily Dungeon on weekdays, and each summon has a 25% chance to be Awakened and a 5% chance to be Transcended (once unlocked).\n• Special Options can now be changed and take effect even on slots with no equipment equipped.\n• You can now see the shortened duration before sending an Expedition.\n• Codex collection rewards have been adjusted. Equipment now earns Collection Score for each piece collected, even if the group is not complete.\n• Added Job Advancement, Pet, Smart Auto-Upgrade and Expedition guides, and updated the Equipment, Hunter and Successor guides.\n• Fixed an issue where Enhancement Dungeon buttons were hidden on wide screens such as tablets and foldables.\n• Fixed various issues.",
      },
    },
    {
      version: "1.1.9",
      body: {
        ko: "• 계승자 1차 전직을 추가했습니다. 아크·슬레이어·스톰브링어·섀도우·소드마스터·타임키퍼 중 하나로 계승할 수 있으며, 직업별 정수 1,500개와 엘릭서 3,000개로 해금합니다. 해금 전에도 직업마다 5분 동안 타워에서 체험할 수 있습니다.\n• 전직 능력은 던전에도 적용됩니다. 엘릭서 던전 편성은 최대 5칸으로 바뀌고 계승자도 한 칸을 차지해 출전할 수 있으며, 모든 던전에서 같은 헌터끼리 가까이 모이면 합체합니다. 합체에 맞춰 일일 던전 석상 체력과 엘릭서 던전 보상 기준을 낮게 조정했습니다.\n• 일일 던전 보상 「영혼석」이 소울스톤과 헷갈리지 않도록 이름을 「정수」로 바꿨습니다.\n• 펫을 추가했습니다. 도감·장비 제작 안내를 마치면 첫 펫 가고일 해금 재료를 드리며, 30종의 펫을 모아 키우면 공격력·체력·골드 획득량이 오릅니다. 사냥 1,500마리마다 펫 결정 조각을 얻고, 조각 15개로 펫 결정 1개를 만듭니다.\n• 도전 탭에 강화던전을 추가했습니다. 30초 안에 골렘을 쓰러뜨리는 30단계 던전으로, 하루 무료 1회와 광고 1회 입장할 수 있습니다. 전투 화면에 뜨는 번호를 타이밍에 맞춰 누르면 공격 속도가 오릅니다. 처음 클리어하면 단계에 따라 강화석과 펫 결정 3개를, 다시 클리어하거나 소탕하면 강화석과 펫 결정 조각 10개를 얻습니다.\n• 할로윈 야시장 이벤트를 시작합니다. 사냥과 도전으로 이벤트 재화를 모아 보상과 교환할 수 있으며, 기간은 이벤트 화면에서 확인할 수 있습니다.\n• 메뉴의 「보상」에 엘릭서 정기권 도장 카드를 추가했습니다. 받은 날과 남은 날을 한눈에 볼 수 있으며, 정기권을 구매하신 적이 있는 분께는 30일분을 한 번 더 드립니다.\n• 메뉴의 「보상」에 일일·주간 미션을 추가했습니다. 플레이하면 미션 점수가 쌓이고, 단계마다 엘릭서·소울스톤·유물 상자·재료 상자를 받습니다. 일일 미션은 매일, 주간 미션은 매주 초기화됩니다.\n• 튜토리얼 보상을 3배로 늘렸습니다. 이미 진행하신 분께는 완료한 단계만큼 늘어난 보상을 드립니다(골드 제외).\n• 메뉴에 통합 프리셋을 추가했습니다. 타워·던전·원정·방치 보상·헌터 레벨업의 장비 프리셋을 한 화면에서 정하고 한 번에 적용합니다.\n• 스마트 자동 강화의 「효율 강화」가 전투력 기준으로 강화 대상을 고르고 배수를 자동으로 정합니다.\n• 오프라인 자동 등반 결과를 오프라인 보상 창 아래에서 함께 볼 수 있고, 자동 등반 한도를 최고 계승층의 90%로 올렸습니다.\n• 도감 수집 보상을 늘렸습니다(헌터·장비·펫·계승자 전직). 도감 랭킹은 도감 수집 점수로 순위를 매깁니다.\n• 더블 히트로 몬스터를 처치해도 흡혈 등 처치 효과가 적용됩니다.\n• 절전 모드의 발열과 배터리 소모를 줄였고, 시작 화면 연출을 새로 바꿨습니다.\n• 여러 문제를 수정했습니다.",
        en: "• Added the first Job Advancement for Successors. At Succession, choose Arc, Slayer, Stormbringer, Shadow, Swordmaster or Timekeeper. Each job unlocks with 1,500 Essence of that job and 3,000 Elixir, and you can try each job in the Tower for 5 minutes even before unlocking it.\n• Job Advancement abilities also work in dungeons. Elixir Dungeon lineups now have up to 5 slots, and your successor can take one of them. In every dungeon, identical hunters merge when they get close. To match merging, Daily Dungeon statue HP and the score needed for Elixir Dungeon rewards have been lowered.\n• Renamed the Daily Dungeon reward \"Spirit Stone\" to \"Essence\" so it is not confused with Soul Stone.\n• Added Pets. After the Codex and equipment crafting guides, you receive the materials to unlock your first pet, the Gargoyle. Collect and raise 30 pets to increase ATK, HP and Gold Gain. Earn a Pet Crystal Fragment for every 1,500 monsters hunted, and turn 15 fragments into 1 Pet Crystal.\n• Added the Enhancement Dungeon to the Challenge tab. Defeat a golem within 30 seconds across 30 stages, with 1 free entry and 1 ad entry per day. Tap the numbers that appear on the battle screen in time to raise your attack speed. Your first clear of a stage gives Enhancement Stones based on the stage and 3 Pet Crystals; clearing it again or using Sweep gives Enhancement Stones and 10 Pet Crystal Fragments.\n• The Halloween Night Market event has begun. Collect event currency by hunting and taking on challenges, then exchange it for rewards. Check the event screen for the schedule.\n• Added the Elixir Pass stamp card to Rewards in the Menu. See your claimed and remaining days at a glance. Players who have bought the pass before receive 30 more days once.\n• Added Daily and Weekly Missions to Rewards in the Menu. Playing earns mission points, and each milestone gives Elixir, Soul Stones, Relic Chests and Material Boxes. Daily missions reset every day and weekly missions every week.\n• Tripled tutorial rewards. Players who already progressed receive the extra rewards for the steps they completed (except Gold).\n• Added Unified Presets to the Menu. Set the equipment presets for Tower, Dungeon, Expedition, Idle rewards and Hunter level-up on one screen and apply them all at once.\n• Efficiency upgrade in Smart Auto-Upgrade now picks targets by combat power and sets the multiplier automatically.\n• Offline Progress results now appear at the bottom of the Offline Rewards window, and the auto-climb limit has been raised to 90% of your Highest Succession Floor.\n• Increased Codex collection rewards (hunters, equipment, pets and Successor Job Advancements). The Codex ranking is now ranked by Collection Score.\n• Defeating a monster with a double hit now also triggers on-kill effects such as Lifesteal.\n• Reduced heat and battery drain in Sleep Mode, and refreshed the title screen.\n• Fixed various issues.",
      },
    },
    {
      version: "1.1.8",
      body: {
        ko: "• 선물 우편함을 추가했습니다. 계정을 연동하면 업데이트·점검 보상 같은 선물을 메뉴의 우편함에서 받을 수 있습니다.\n• 엘릭서 던전 주간 순위 보상을 추가했습니다. 매주 월요일 순위가 초기화되면 지난 주 순위 보상이 우편함으로 도착하며, 받지 못한 보상은 최근 4주까지 한 번에 받습니다. 순위 보상표에 내 순위 구간을 표시하고 로비에서 지난 주 결과를 볼 수 있습니다.\n• 화면 양옆의 아이콘을 오른쪽 위 메뉴 버튼 하나로 모았습니다. 출석, 우편함, 원정대, 도감, 랭킹, 업데이트, 절전 모드를 메뉴에서 열 수 있으며, 받을 보상이 있으면 메뉴 버튼에 표시합니다.\n• 원정대 창의 높이를 조절할 수 있습니다. 유물 상자는 아이콘 목록에서 유물을 고르고 여러 개를 한 번에 사용할 수 있습니다.\n• 상점 상품을 한 줄에 4개씩 보여 주도록 바꿨습니다.\n• 거인살해자의 창의 보스 피해 증가가 계승자의 즉사 공격에는 적용되지 않습니다. 스타터팩의 유니크 상자에도 연금술사의 도가니 효과가 적용되며, 추가 조각은 조각 +2로 표시합니다.\n• 도감 가이드를 도감 전체를 설명하도록 새로 쓰고, 유물 효과 문구와 일부 언어의 헌터 이름을 바로잡았습니다.\n• 여러 문제를 수정했습니다.",
        en: "• Added the Mailbox. Link your account to receive gifts such as update and maintenance rewards in the Mailbox in the Menu.\n• Added weekly ranking rewards to the Elixir Dungeon. When the ranking resets every Monday, last week's ranking reward arrives in your Mailbox. Unclaimed rewards from up to the last 4 weeks arrive all at once. The rank rewards table highlights your rank range, and the lobby shows last week's result.\n• The icons on both sides of the screen are now gathered into a single Menu button at the top right. Open Check-in, Mailbox, Expedition, Codex, Ranking, Updates and Sleep Mode from the Menu, and the Menu button shows a badge when there is a reward to claim.\n• You can now adjust the height of the Expedition window. For Relic Boxes, you can now pick a relic from the icon list and open several at once.\n• The Shop now shows 4 items per row.\n• The Giantslayer Spear's boss damage bonus no longer applies to the successor's instant-kill attack. The Alchemist Crucible now also works on Unique Chests from the Starter Pack, and its extra fragment is shown as +2 Fragments.\n• Rewrote the Codex Guide to cover every Codex, and corrected relic effect text and some hunter names in several languages.\n• Fixed various issues.",
      },
    },
    {
      version: "1.1.7",
      body: {
        ko: "• 엘릭서 던전을 추가했습니다. 도전 탭의 경쟁전에서 타이밍 게이지에 맞춰 엘릭서 가마솥을 공격해 엘릭서를 얻고 주간 순위를 겨루세요.\n• 초보자 계승 부스트를 추가했습니다. 최고 계승 층이 301층 이하인 유저는 계승 10회 동안 엘릭서·소울스톤 계승 보상을 300층분까지 5배로 받습니다. 남은 횟수는 계승 확인창과 완료 화면에서 볼 수 있습니다.\n• 7일 출석 이벤트를 추가했습니다. 모든 유저가 한 번 참여할 수 있으며, 하루 한 번 접속할 때마다 일차별 보상을 받고 빠진 날이 있어도 다음 접속 때 이어서 받습니다. 7일치 보상 합계는 엘릭서 100개, 소울스톤 800개, 레어 상자 40개, 유니크 상자 55개, 레전드 선택상자 15개입니다.\n• 신규 유물 9종을 추가했습니다. 재등반 층 도약, 보스 피해, 계승 시 스킬 레벨 유지 등 새 효과를 만나보세요. 도감의 유물 수집 보상 단계도 +300까지 늘렸습니다.\n• 채팅에 언어별 채널을 추가했습니다. 업데이트 후 처음 열면 게임 언어 채널로 이동하며, 전체 채널에서는 모든 유저와 대화할 수 있습니다.\n• 튜토리얼이 할 일과 보상을 화면 위쪽에 바로 보여 주도록 바꾸고, 가이드를 한 장씩 넘겨 보는 카드로 개편했습니다.\n• 유물 상세, 계승 확인, 계승 시작층 선택 화면을 새롭게 디자인했습니다. 헌터·계승자 공격 이펙트를 교체하고 원정대 파견 연출을 추가했습니다.\n• 안드로이드 뒤로가기 버튼이 열린 창부터 닫습니다. 일괄 장착·전체 합성, 일일 던전 엘릭서 입장·소탕, 레전드 선택상자는 확인 후 진행됩니다.\n• 스마트 자동 강화에서 헌터 해금을 켜도 강화를 계속하며 해금 골드를 적립하고, 해금이 가까울 때만 잠시 강화를 멈추고 골드를 저축합니다.\n• 제작 연구 화면에서 화살표 버튼으로 다른 제작 레벨의 등급별 확률을 미리 볼 수 있게 했습니다.\n• 일부 숫자가 1 작게 보이던 문제, 긴 번역 문구가 잘리던 문제, 일부 iOS 기기에서 앱이 종료되던 문제, 광고 관련 문제 등 여러 문제를 수정했습니다.",
        en: "• Added the Elixir Dungeon. In Competitive on the Challenge tab, attack the Elixir Cauldron in time with the timing gauge to earn Elixir and compete in the weekly ranking.\n• Added the Starter Succession Boost. If your Highest Succession Floor is 301 or lower, your next 10 Successions multiply Elixir and Soul Stone rewards by 5, up to 300 floors' worth. Remaining uses are shown on the Succession confirmation and completion screens.\n• Added the 7-Day Check-in Event. Every player can take part once: log in once a day to claim each day's reward, and if you miss a day, simply continue on your next login. The 7 days give a total of 100 Elixir, 800 Soul Stones, 40 Rare Chests, 55 Unique Chests and 15 Legend Choice Boxes.\n• Added 9 new relics with effects like floor jumps while re-climbing, boss damage and keeping skill levels on Succession. Relic Collection Reward Steps in the Codex now go up to +300.\n• Added language channels to chat. After the update, chat first opens in your game language's channel, and the Global channel lets you talk with everyone.\n• The tutorial now shows your current task and reward at the top of the screen, and guides are now cards you flip through page by page.\n• Redesigned the Relic Details, Succession confirmation and Succession Start Floor selection screens. Refreshed hunter and successor attack effects and added an Expedition dispatch animation.\n• The Android back button now closes open windows first. Auto-Equip, Bulk Synthesis, Daily Dungeon Elixir entries and sweeps, and the Legend Choice Box now ask for confirmation.\n• With hunter unlocks on, Smart Auto-Upgrade keeps upgrading while setting Gold aside for the next unlock, and only pauses briefly to save Gold when an unlock is close.\n• In Crafting Research, the arrow buttons now let you preview grade chances at other Crafting Levels.\n• Fixed some numbers showing 1 less than the actual value, long translated text being cut off, the app closing on some iOS devices, ad-related issues and more.",
      },
    },
    {
      version: "1.1.6",
      body: {
        ko: "• 일일 던전을 추가했습니다. 요일별 던전에서 헌터를 편성하고 영혼석을 획득하세요.\n• 원정대를 추가했습니다. 헌터를 파견해 의뢰를 완료하고 원정대 보상을 획득하세요.\n• 도감을 확장했습니다. 헌터·계승자·유물·장비 정보와 수집 보상, 능력치 계산식을 확인할 수 있습니다.\n• 월드 채팅을 추가했습니다. 채널을 선택해 대화하고 차단·신고 기능을 이용할 수 있습니다.\n• 장비 강화·돌파와 특수옵션을 추가했습니다. 프리셋으로 콘텐츠별 장비 옵션을 설정할 수 있습니다.\n• 추석 이벤트가 시작됩니다. 몬스터를 처치해 삼색 송편을 모으고 송편 장터에서 보상으로 교환하세요.\n• 도감 골드 보너스와 일일 던전 등 성장 밸런스를 조정했습니다.\n• 주요 화면과 조작 편의성을 개선하고 저장·보상 처리 등 여러 문제를 수정했습니다.",
        en: "• Added Daily Dungeons. Form hunter lineups for each day's dungeon and earn Spirit Stones.\n• Added Expeditions. Dispatch hunters to complete requests and earn Expedition rewards.\n• Expanded the Codex with hunter, successor, relic and equipment details, collection rewards and stat formulas.\n• Added world chat with channel selection, blocking and reporting.\n• Added equipment enhancement, breakthroughs and special options. Use presets to set equipment options for each type of content.\n• The Chuseok event is here! Defeat monsters to collect three colors of songpyeon and exchange them for rewards at the Songpyeon Market.\n• Adjusted progression balance, including Codex Gold bonuses and Daily Dungeons.\n• Improved key screens and controls, and fixed issues with saving, reward processing and more.",
      },
    },
    {
      version: "1.1.5",
      body: {
        ko: "• 스킬 자동 사용(AUTO)을 추가했습니다. 켜 두면 준비된 액티브 스킬을 전투 중 자동으로 사용합니다.\n• 스마트 자동 강화가 스킬도 강화합니다. 유물 Lv.4에서 패시브, Lv.6에서 액티브 스킬 자동 강화가 해금됩니다.\n• 장비 제작 재료를 직접 고르거나 AUTO로 채울 수 있습니다. 한 번 획득한 장비는 합성으로 모두 사용해도 획득 표시가 유지됩니다.\n• 다음에 해금할 헌터를 목록 최상단에 표시하는 설정을 추가했습니다.\n• 몬스터 크기에 맞는 그림자를 추가했습니다.\n• 후반 층 밸런스를 조정하고, 유물 조합 수량 표기 등 여러 문제를 수정했습니다.",
        en: "• Added Skill AUTO. When enabled, ready active skills are used automatically during combat.\n• Smart Auto-Upgrade now upgrades skills too. Passive skill auto-upgrade unlocks at relic Lv.4 and active skill auto-upgrade at Lv.6.\n• You can now pick crafting materials yourself or fill them with AUTO. Once obtained, equipment keeps its obtained mark even if you use every copy as synthesis material.\n• Added a setting that shows the next hunter to unlock at the top of the list.\n• Added ground shadows sized to each monster.\n• Adjusted late-floor balance and fixed the relic combination quantity display and other issues.",
      },
    },
    {
      version: "1.1.4",
      body: {
        ko: "• 공용 장비를 추가했습니다. 6종 부위의 장비를 제작·연구·합성하고, 장착으로 헌터를 강화하세요.\n• 자동화 엘릭서 유물 2종을 추가했습니다. 계승자 자동생성과 골드 자동강화·헌터 자동해금 기능을 사용할 수 있습니다.\n• 헌터의 기본 능력치와 돌파 효과를 조정해 성장 밸런스를 개편했습니다.\n• 첫 결제 패키지, 자동화 유물 패키지, 엘릭서 정기권과 몬스터 재료 상자를 상점에 추가했습니다.\n• 장비 제작 화면과 장비·유물 획득 연출을 개선했습니다. 유물 조합·재료 교환 오류와 랭킹 반영 지연 등 여러 문제를 수정했습니다.\n\n구매하신 것들에 대한 마일리지 소급이 늦어지고 있습니다! 문의 메일로 UID와 영수증 번호를 알려주시면 지급해드리도록 하겠습니다. 감사합니다.",
        en: "• Added shared equipment. Craft, research, and synthesize equipment for six slots, then equip it to strengthen your hunters.\n• Added two automation Elixir relics. Automatically summon successors, perform Gold upgrades, and unlock hunters.\n• Rebalanced progression by adjusting hunters' base stats and breakthrough effects.\n• Added a first-purchase pack, automation relic packs, an Elixir pass, and monster material boxes to the shop.\n• Improved the equipment crafting screen and the animations for obtaining equipment and relics. Fixed relic combination and material exchange issues, ranking update delays, and other bugs.\n\nMileage credits for your past purchases are taking longer than expected! Please send your UID and receipt number to our support email, and we will credit your Mileage. Thank you.",
      },
    },
    {
      version: "1.1.3",
      body: {
        ko: "• 앱이 비정상적으로 종료되는 문제를 긴급 수정했습니다.",
        en: "• Released an emergency fix for an issue that caused the app to close unexpectedly.",
      },
    },
    {
      version: "1.1.2",
      body: {
        ko: "• 유물 10종을 추가했습니다. 계승자 액티브 스킬의 쿨타임·지속시간과 계승 시작 골드를 강화합니다.\n• 마일리지 상점을 추가했습니다. 적립한 마일리지로 상품을 교환하세요.\n• 오프라인 자동 등반을 추가했습니다. 접속하지 않은 동안에도 층이 오르고 상자와 재료가 쌓입니다.\n• 강화 배수 ×50과 도감 전체 수령 버튼을 추가했습니다.\n• 황금 스킬 사용법을 안내하는 튜토리얼 단계를 추가했습니다.\n• 계정 연동 확인 팝업 등 UI를 개선했습니다.\n• 밸런스를 조정하고 버그·보안 문제를 수정했습니다.",
        en: "• Added 10 new Relics that shorten Successor active skill cooldowns, extend their durations, and boost starting gold after Succession.\n• Added the Mileage shop. Exchange the Mileage you earn for rewards.\n• Added Offline Progress. Floors, chests and materials keep accumulating while you are away.\n• Added a ×50 upgrade multiplier and a Claim All button in the Codex.\n• Added a tutorial step that teaches how to use the Gold Skill.\n• Improved the UI, including a new account linking confirmation popup.\n• Adjusted balance and fixed bugs and security issues.",
      },
    },
    {
      version: "1.1.1",
      body: {
        ko: "• 광고 시청 중 배경음이 계속 재생되던 문제를 수정했습니다.\n• 후반 밸런스를 조정했습니다.\n• 도감 UI 개선 및 기타 버그를 수정했습니다.",
        en: "• Fixed background music continuing to play during ads.\n• Adjusted late-game balance.\n• Improved the Codex UI and fixed other bugs.",
      },
    },
    {
      version: "1.1.0",
      body: {
        ko: "• 명예 랭킹을 추가했습니다. 최고 층·전투력 등 다양한 부문에서 경쟁하세요.\n• 랭킹 도입에 맞춰 계승 횟수가 0으로 초기화되었습니다. 계승으로 얻은 보상과 성장은 그대로 유지됩니다.\n• 몬스터 도감을 추가했습니다. 도감 레벨을 올려 영구 능력치 보너스를 획득하세요.\n• 프로필 화면을 개편하고 닉네임·국가 설정을 추가했습니다.\n• 광고 시청 버프를 추가했습니다. 활성화된 버프는 게임 화면에서 바로 확인할 수 있습니다.\n• 방치 보상을 개편했습니다. 이제 플레이 중에도 보상이 계속 쌓입니다.\n• 특수강화·도감 튜토리얼을 추가했습니다.",
        en: "• Added Honor Rankings. Compete in categories like highest floor and combat power.\n• Succession counts were reset to 0 for the ranking launch. Rewards and growth earned from successions are kept.\n• Added the Monster Codex. Level it up to earn permanent stat bonuses.\n• Revamped the profile screen and added nickname and country settings.\n• Added ad-viewing buffs. Active buffs are shown right on the game screen.\n• Reworked idle rewards. They now keep accumulating even while you play.\n• Added SP Enhance and Codex tutorials.",
      },
    },
    {
      version: "1.0.9",
      body: {
        ko: "• 광고 관련 버그와 오류를 수정했습니다.\n• UI를 개선했습니다.\n• 앱 크래시 안정성을 개선했습니다.\n• Google Play 인앱 업데이트 기능을 추가했습니다.",
        en: "• Fixed ad-related bugs and errors.\n• Improved the UI.\n• Improved app stability and reduced crashes.\n• Added Google Play in-app updates.",
      },
    },
    {
      version: "1.0.8",
      body: {
        ko: "• 버그와 앱 크래시를 수정했습니다.\n• 액티브 스킬 활성화 디자인을 개선했습니다.\n• 엘릭서로 구매하는 시간 골드 상품을 추가했습니다.\n• 계승 층 보너스를 완화했습니다.\n• 가이드 팝업을 개선했습니다.\n• 절전 모드(사이드 버튼 패널)를 추가하고 성능·발열을 최적화했습니다.\n• 엘릭서 등급 유물을 상향했습니다.(유물 가산 후 전체 가산)",
        en: "• Fixed bugs and app crashes.\n• Improved the active skill activation visuals.\n• Added shop products that trade Elixir for hours' worth of Gold.\n• Toned down Succession floor bonuses.\n• Improved the guide popup.\n• Added Sleep Mode (side button panel) and optimized performance/heat.\n• Buffed Elixir-grade relics (global bonus after relic additives).",
      },
    },
    {
      version: "1.0.7",
      body: {
        ko: "• 유물 밸런스를 조정했습니다.\n• 레어·유니크 상자 확률 유물과 재등반 배속 유물(엘릭서 모래시계)을 추가했습니다.\n• 고티어 엘릭서 상품(500/1500/4500)을 추가했습니다.\n• 계정 연동과 클라우드 세이브(백업/복원)를 추가했습니다.\n• 구매 복원과 분할 화면·플로팅 윈도우 일시정지 문제를 수정했습니다.\n• 하단 시트 크기 조절·딤 제거·최상층 이동 등 UX를 개선했습니다.\n• 강화 가능 알림·유물 전체 강화·엘릭서 유물 다중 구매·강화 배수 유지를 추가했습니다.",
        en: "• Adjusted relic balance.\n• Added rare/unique chest-chance relics and the Elixir Hourglass re-climb speed relic.\n• Added high-tier Elixir packs (500/1500/4500).\n• Added account linking and cloud save (backup/restore).\n• Fixed purchase restore and pause issues in split-screen/floating window modes.\n• Improved UX: bottom-sheet resize, dim removal, and jump-to-top-floor.\n• Added upgrade alerts, bulk relic upgrade, multi-buy for Elixir relics, and persistent upgrade multipliers.",
      },
    },
    {
      version: "1.0.6",
      body: {
        ko: "• 전투 성능을 최적화해 헌터가 많을 때 프레임 드랍을 줄였습니다.\n• 군주·정령·천사 헌터의 공명형 스탯 보너스를 추가했습니다.\n• 계승 시작층 변경 관련 로직과 밸런스를 조정했습니다.\n• 흡혈·그림자·이펙트·UI 관련 버그를 수정했습니다.",
        en: "• Optimized combat performance to reduce frame drops when many hunters are active.\n• Added resonance stat bonuses for Ruler, Spirit, and Angel hunters.\n• Adjusted logic and balance related to Succession start floor changes.\n• Fixed lifesteal, shadow, effect, and UI bugs.",
      },
    },
    {
      version: "1.0.5",
      body: {
        ko: "• 업데이트 내역(패치노트) 화면을 추가했습니다.\n• 신규 유물 17종(포탈/헌터 타입별/계승 시작층)을 추가했습니다.\n• 헌터 목록에 티어·사거리·스폰 쿨타임 정보를 추가했습니다.\n• 흡혈 회복·계승자 소환 이펙트와 전투 유닛 그림자를 추가했습니다.\n• TopHud 좌측 사이드 메뉴 UI를 개선했습니다.(접기/펴기)\n• 여러 버그를 수정하고 UI를 다듬었습니다.",
        en: "• Added an update history (patch notes) screen.\n• Added 17 new relics (portal / hunter-type / Succession start floor).\n• Added tier, range, and spawn cooldown info to the hunter list.\n• Added lifesteal recovery and Successor summon effects, plus battle unit shadows.\n• Improved the left side menu on the top HUD (collapse/expand).\n• Fixed various bugs and polished the UI.",
      },
    },
    {
      version: "1.0.4",
      body: {
        ko: "• 신규 패시브 스킬 '흡혈'을 추가했습니다.\n• 층 파괴 연출과 UI를 개선했습니다.\n• 튜토리얼 안내를 개선했습니다.\n• 밸런스를 조정하고 로딩 성능을 최적화했습니다.",
        en: "• Added a new passive skill, 'Lifesteal'.\n• Improved the floor-destroy effect and UI.\n• Improved tutorial guidance.\n• Adjusted balance and optimized loading performance.",
      },
    },
    {
      version: "1.0.3",
      body: {
        ko: "• 신규 유물이 추가되었습니다. (계승 보상 유물 등)\n• 확률형 상품의 세부 확률 정보 화면을 추가했습니다.\n• 몬스터 HP 회복 요소를 추가했습니다.\n• 여러 클릭 오류와 밸런스를 조정했습니다.",
        en: "• Added new relics (including Succession-reward relics).\n• Added a detailed drop-rate disclosure screen for random items.\n• Added monster HP recovery.\n• Fixed various click issues and adjusted balance.",
      },
    },
    {
      version: "1.0.2",
      body: {
        ko: "• 전반적인 UI를 다듬었습니다.\n• 계승자 관련 오류를 수정했습니다.\n• 결제 안정성을 개선했습니다.",
        en: "• Polished the overall UI.\n• Fixed Successor-related bugs.\n• Improved purchase stability.",
      },
    },
    {
      version: "1.0.1",
      body: {
        ko: "• 광고 시청 안내를 더 명확하게 개선했습니다.\n• 튜토리얼이 진행되지 않던 문제를 수정했습니다.",
        en: "• Improved ad-viewing guidance for clarity.\n• Fixed an issue where the tutorial could not proceed.",
      },
    },
    {
      version: "1.0.0",
      body: {
        ko: "헌터 타워 정식 출시! 🎉\n탑을 오르며 헌터를 성장시키는 방치형 RPG의 여정을 시작하세요.",
        en: "Hunter Tower is officially live! 🎉\nBegin your idle RPG journey — climb the tower and grow your hunters.",
      },
    },
  ],
};
