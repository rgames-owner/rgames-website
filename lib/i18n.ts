export type Lang = 'ko' | 'en';

export interface PolicySection {
  h: string;
  b: string;
}

export interface CompanyRow {
  k: string;
  v: string;
}

export interface Dict {
  navGames: string;
  navCompany: string;
  navContact: string;
  heroDesc: string;
  gamesTitle: string;
  studio: string;
  upcoming: string;
  learnMore: string;
  download: string;
  menu: string;
  previousShot: string;
  nextShot: string;
  screenshot: string;
  backToTop: string;
  companyTitle: string;
  contactTitle: string;
  contactDesc: string;
  footLegal1: string;
  footEmail: string;
  footPrivacy: string;
  footTerms: string;
  footPatchNotes: string;
  footSupport: string;
  privacyTitle: string;
  termsTitle: string;
  // 개인정보처리방침과 이용약관은 개정 시점이 서로 달라 시행일을 분리해 관리한다.
  privacyEffectiveDate: string;
  termsEffectiveDate: string;
  companyRows: CompanyRow[];
  privacySections: PolicySection[];
  termsSections: PolicySection[];
}

export const CONTACT = {
  csEmail: 'cs.team@rgames.co.kr',
};

const businessNumber = '680-20-02554';

export const DICT: Record<Lang, Dict> = {
  ko: {
    navGames: '게임',
    navCompany: '회사',
    navContact: '문의',
    heroDesc:
      '영어 R과 한국어 ‘알’은 소리가 같습니다. 그 소리에서 시작해, 알을 깨고 나오는 마음으로 알 게임즈(R Games)라는 이름을 지었습니다. 짧은 시간에도 성장의 재미가 느껴지는 모바일 게임을 만듭니다.',
    gamesTitle: '게임 소개',
    studio: '알 게임즈',
    upcoming: '출시 예정',
    learnMore: '게임 소개',
    download: '다운로드',
    menu: '메뉴',
    previousShot: '이전 스크린샷',
    nextShot: '다음 스크린샷',
    screenshot: '스크린샷',
    backToTop: '맨 위로',
    companyTitle: '회사 정보',
    contactTitle: '문의하기',
    contactDesc:
      '게임 관련 문의, 버그 제보, 제휴 제안 모두 환영합니다. 이메일로 보내주시면 빠르게 답변드리겠습니다.',
    footLegal1: `알 게임즈 (R Games) | 대표: 명석 | 사업자등록번호: ${businessNumber}`,
    footEmail: '이메일',
    footPrivacy: '개인정보처리방침',
    footTerms: '이용약관',
    footPatchNotes: '패치노트',
    footSupport: '고객지원',
    privacyTitle: '개인정보처리방침',
    termsTitle: '이용약관',
    privacyEffectiveDate: '시행일: 2026년 8월 3일',
    termsEffectiveDate: '시행일: 2026년 7월 11일',
    companyRows: [
      { k: '법인명 (상호)', v: '알 게임즈 (R Games)' },
      { k: '주요 사업', v: '모바일 게임 개발 및 서비스' },
    ],
    privacySections: [
      {
        h: '1. 총칙',
        b: '알 게임즈(R Games, 이하 "회사")는 「개인정보 보호법」 등 관련 법령을 준수하며, 이용자의 개인정보를 보호하기 위해 최선을 다합니다. 본 방침은 회사가 제공하는 모든 게임 및 서비스(Hunter Tower 포함, 이하 "서비스")에 적용됩니다.',
      },
      {
        h: '2. 수집하는 개인정보 항목 및 수집 방법',
        b: '회사의 게임은 별도의 회원가입 없이 이용할 수 있으며, 이름·이메일 등 개인 식별 정보를 직접 수집하지 않습니다.\n서비스 이용 과정에서 다음 정보가 자동으로 수집될 수 있습니다.\n• 기기 정보(기기 모델, OS 버전, 언어 설정)\n• 광고 식별자(ADID/IDFA)\n• 앱 이용 기록 및 오류 로그\n• 인앱 결제 시 스토어(Google Play, ONE store, App Store)가 처리하는 결제 정보(회사는 카드번호 등 결제 수단 정보를 직접 수집하지 않습니다)\n\n이용자가 클라우드 저장·랭킹 등 선택 기능을 이용하기 위해 플랫폼 계정(Android: Google Play Games, iOS: Apple Game Center)으로 로그인하는 경우 아래 정보가 추가로 처리됩니다.\n• 계정 식별자(Unity Authentication 플레이어 ID, 플랫폼 계정 식별자)\n• 이용자가 직접 입력한 랭킹 표시명(닉네임) — 랭킹 목록을 통해 다른 이용자에게 공개됩니다\n• 게임 진행 데이터에서 계산된 랭킹 점수\n• 클라우드에 동기화된 게임 진행 데이터\n로그인은 선택 사항이며, 로그인하지 않으면 게임 진행 데이터는 기기에만 저장됩니다.',
      },
      {
        h: '3. 개인정보의 수집 및 이용 목적',
        b: '• 게임 서비스의 제공 및 운영\n• 보상형 광고 등 광고 서비스 제공\n• 서비스 오류 분석 및 품질 개선\n• 클라우드 저장을 통한 게임 진행 복원\n• 랭킹 서비스 제공(표시명·순위·점수의 공개 표시 포함)\n• 부정 이용 방지',
      },
      {
        h: '4. 개인정보의 제3자 제공 및 처리 위탁',
        b: '회사는 서비스 제공을 위해 다음 사업자가 제공하는 도구를 사용하며, 해당 과정에서 광고 식별자 등 일부 정보가 각 사업자에게 전송될 수 있습니다.\n• Google AdMob (광고 제공)\n• Google Firebase (오류 분석 및 통계)\n• Google Play, ONE store, Apple App Store (인앱 결제 처리)\n• Unity Gaming Services (계정 인증, 클라우드 저장, 랭킹 — 로그인 시)\n• Google Play Games (Android), Apple Game Center (iOS) (플랫폼 계정 인증 — 로그인 시)\n각 사업자의 개인정보 처리에 관한 사항은 해당 사업자의 개인정보처리방침을 따릅니다. 위 사업자 중 일부는 해외(미국 등)에 서버를 두고 정보를 처리할 수 있습니다.',
      },
      {
        h: '5. 개인정보의 보유 및 이용 기간',
        b: '수집된 정보는 수집·이용 목적이 달성되면 지체 없이 파기합니다. 다만 관계 법령에 따라 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.\n계정·클라우드 저장·랭킹 데이터는 이용자가 계정 삭제를 요청하거나 앱 내 계정 삭제 기능을 이용할 때까지 보관되며, 삭제 시 함께 파기됩니다.',
      },
      {
        h: '6. 이용자의 권리',
        b: '이용자는 기기 설정에서 광고 식별자를 재설정하거나 맞춤형 광고를 제한할 수 있습니다.\n• Android: 설정 > Google > 광고\n• iOS: 설정 > 개인정보 보호 > 추적\n랭킹 표시명(닉네임)은 앱 내 설정 화면에서 언제든 변경할 수 있으며, 계정 및 클라우드 저장·랭킹 데이터는 앱 내 설정 화면의 계정 삭제 기능으로 삭제할 수 있습니다.\n또한 이용자는 아래 연락처를 통해 자신의 정보에 대한 열람·삭제를 요청할 수 있습니다.',
      },
      {
        h: '7. 아동의 개인정보',
        b: '회사는 만 14세 미만 아동의 개인정보를 고의로 수집하지 않습니다. 아동의 정보가 수집된 사실을 알게 된 경우 지체 없이 삭제합니다.',
      },
      {
        h: '8. 개인정보의 안전성 확보 조치',
        b: '회사는 수집된 정보를 암호화된 통신(HTTPS)으로 전송하는 등 개인정보의 안전한 처리를 위한 기술적 조치를 시행하고 있습니다.',
      },
      {
        h: '9. 개인정보 보호책임자',
        b: `개인정보 보호책임자: 알 게임즈 대표\n이메일: ${CONTACT.csEmail}`,
      },
      {
        h: '10. 고지의 의무',
        b: '본 방침의 내용이 변경되는 경우, 변경 사항을 시행일 7일 전부터 본 페이지를 통해 공지합니다.\n본 방침은 2026년 8월 3일부터 시행됩니다. (직전 방침 시행일: 2026년 7월 11일 / 주요 변경: 계정 로그인·클라우드 저장·랭킹 관련 처리 항목 추가)',
      },
    ],
    termsSections: [
      {
        h: '제1조 (목적)',
        b: '본 약관은 알 게임즈(R Games, 이하 "회사")가 제공하는 게임 및 관련 서비스(이하 "서비스")의 이용 조건과 절차, 회사와 이용자의 권리·의무 및 책임 사항을 규정함을 목적으로 합니다.',
      },
      {
        h: '제2조 (정의)',
        b: '• "서비스"란 회사가 모바일 기기 등을 통해 제공하는 게임 및 부수 서비스를 말합니다.\n• "이용자"란 본 약관에 따라 서비스를 이용하는 자를 말합니다.\n• "유료 콘텐츠"란 이용자가 서비스 내에서 유상으로 구매하는 재화 및 아이템을 말합니다.',
      },
      {
        h: '제3조 (약관의 효력 및 변경)',
        b: '본 약관은 서비스 내 또는 회사 웹사이트에 게시함으로써 효력이 발생합니다. 회사는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 변경 시 시행일 7일 전(이용자에게 불리한 변경은 30일 전)부터 공지합니다.',
      },
      {
        h: '제4조 (서비스의 제공 및 변경)',
        b: '회사는 연중무휴, 1일 24시간 서비스 제공을 원칙으로 합니다. 다만 시스템 점검, 서버 장애, 기타 운영상 필요에 따라 서비스의 전부 또는 일부가 일시 중단될 수 있으며, 회사는 사전 또는 부득이한 경우 사후에 이를 공지합니다. 회사는 게임 콘텐츠(밸런스, 이벤트 등)를 수시로 변경할 수 있습니다.',
      },
      {
        h: '제5조 (유료 콘텐츠 및 결제·환불)',
        b: '유료 콘텐츠의 구매 및 결제는 각 앱 마켓(Google Play, ONE store, App Store)의 결제 방식과 정책을 따릅니다.\n결제 취소 및 환불은 관련 법령(전자상거래법, 콘텐츠산업진흥법 등)과 각 앱 마켓의 환불 정책에 따라 처리됩니다.\n이미 사용한 유료 콘텐츠 등 법령상 청약철회가 제한되는 경우에는 환불이 제한될 수 있습니다.',
      },
      {
        h: '제6조 (이용자의 의무)',
        b: '이용자는 다음 행위를 해서는 안 됩니다.\n• 비정상적인 방법(해킹, 매크로, 어뷰징 등)으로 서비스를 이용하는 행위\n• 서비스의 소스코드, 데이터를 무단으로 복제·변경·배포하는 행위\n• 회사 또는 제3자의 권리를 침해하거나 서비스 운영을 방해하는 행위\n위반 시 회사는 서비스 이용을 제한할 수 있습니다.',
      },
      {
        h: '제7조 (지식재산권)',
        b: '서비스 및 서비스 내 콘텐츠에 대한 저작권 등 지식재산권은 회사에 귀속됩니다. 이용자는 회사의 사전 승낙 없이 이를 영리 목적으로 이용하거나 제3자에게 이용하게 할 수 없습니다.',
      },
      {
        h: '제8조 (책임의 제한)',
        b: '회사는 천재지변, 이용자의 귀책사유, 무료로 제공되는 서비스의 장애 등에 대하여 관련 법령이 허용하는 범위 내에서 책임을 지지 않습니다. 회사는 이용자가 서비스를 통해 기대하는 수익을 얻지 못한 것에 대해 책임을 지지 않습니다.',
      },
      {
        h: '제9조 (준거법 및 재판관할)',
        b: '본 약관은 대한민국 법령에 따라 해석되며, 서비스 이용과 관련하여 회사와 이용자 간에 분쟁이 발생한 경우 민사소송법에 따른 관할 법원에 제소합니다.',
      },
      {
        h: '부칙',
        b: '본 약관은 2026년 7월 11일부터 시행됩니다.\n문의: cs.team@rgames.co.kr',
      },
    ],
  },
  en: {
    navGames: 'Games',
    navCompany: 'Company',
    navContact: 'Contact',
    heroDesc:
      'In Korean, “R” sounds like al (알) — egg. From that shared sound, and the idea of cracking open an egg, we named ourselves R Games (알 게임즈). We make mobile games where growth feels rewarding, even in short sessions.',
    gamesTitle: 'Our games',
    studio: 'About us',
    upcoming: 'Coming soon',
    learnMore: 'Explore',
    download: 'Download',
    menu: 'Menu',
    previousShot: 'Previous screenshot',
    nextShot: 'Next screenshot',
    screenshot: 'Screenshot',
    backToTop: 'Back to top',
    companyTitle: 'Company',
    contactTitle: 'Get in touch',
    contactDesc:
      'Game inquiries, bug reports, and partnership proposals are all welcome. Email us and we will get back to you quickly.',
    footLegal1: `R Games | CEO: Myung Seok | Business Registration No. ${businessNumber}`,
    footEmail: 'Email',
    footPrivacy: 'Privacy Policy',
    footTerms: 'Terms of Service',
    footPatchNotes: 'Patch Notes',
    footSupport: 'Support',
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Service',
    privacyEffectiveDate: 'Effective date: August 3, 2026',
    termsEffectiveDate: 'Effective date: July 11, 2026',
    companyRows: [
      { k: 'Legal name', v: 'R Games (알 게임즈)' },
      { k: 'Business', v: 'Mobile game development and publishing' },
    ],
    privacySections: [
      {
        h: '1. Overview',
        b: 'R Games ("the Company") complies with applicable privacy laws, including the Personal Information Protection Act of Korea, and is committed to protecting users\' personal information. This policy applies to all games and services provided by the Company, including Hunter Tower ("the Service").',
      },
      {
        h: '2. Information We Collect',
        b: 'Our games can be played without creating an account, and we do not directly collect personally identifiable information such as your name or email address.\nThe following information may be collected automatically while you use the Service:\n• Device information (device model, OS version, language settings)\n• Advertising identifiers (ADID/IDFA)\n• App usage records and error logs\n• Payment information processed by the app stores (Google Play, ONE store, App Store) for in-app purchases — the Company does not directly collect payment credentials such as card numbers.\n\nIf you sign in with a platform account (Android: Google Play Games, iOS: Apple Game Center) to use optional features such as cloud save and rankings, the following is additionally processed:\n• Account identifiers (Unity Authentication player ID and platform account identifier)\n• The ranking display name (nickname) you enter yourself — shown to other players in the ranking list\n• Ranking scores derived from your game progress data\n• Game progress synced to the cloud\nSigning in is optional; if you do not sign in, your game progress is stored only on your device.',
      },
      {
        h: '3. Purpose of Collection and Use',
        b: '• Providing and operating the game service\n• Serving ads, including rewarded ads\n• Analyzing errors and improving quality\n• Restoring game progress through cloud save\n• Providing ranking services (including public display of your display name, rank, and score)\n• Preventing fraudulent use',
      },
      {
        h: '4. Third-Party Services',
        b: 'The Company uses tools provided by the following companies, and certain information such as advertising identifiers may be transmitted to them:\n• Google AdMob (advertising)\n• Google Firebase (crash analytics and statistics)\n• Google Play, ONE store, Apple App Store (in-app purchase processing)\n• Unity Gaming Services (account authentication, cloud save, rankings — when signed in)\n• Google Play Games (Android), Apple Game Center (iOS) (platform account authentication — when signed in)\nThe handling of personal information by each provider is governed by that provider\'s own privacy policy. Some of these providers may process information on servers located outside your country (for example, in the United States).',
      },
      {
        h: '5. Retention Period',
        b: 'Collected information is destroyed without delay once the purpose of collection has been fulfilled, except where retention is required by applicable law, in which case it is kept for the legally required period.\nAccount, cloud-save, and ranking data are retained until you request account deletion or use the in-app account deletion feature, at which point they are deleted together.',
      },
      {
        h: '6. Your Rights',
        b: 'You may reset your advertising identifier or limit personalized ads in your device settings:\n• Android: Settings > Google > Ads\n• iOS: Settings > Privacy > Tracking\nYou can change your ranking display name (nickname) at any time in the app\'s settings screen, and you can delete your account together with cloud-save and ranking data using the account deletion feature in the app\'s settings.\nYou may also request access to or deletion of your information using the contact details below.',
      },
      {
        h: "7. Children's Privacy",
        b: 'The Company does not knowingly collect personal information from children under 14. If we learn that such information has been collected, we will delete it without delay.',
      },
      {
        h: '8. Security Measures',
        b: 'The Company implements technical measures for the safe handling of information, including encrypted transmission (HTTPS).',
      },
      {
        h: '9. Privacy Officer',
        b: `Privacy Officer: CEO of R Games\nEmail: ${CONTACT.csEmail}`,
      },
      {
        h: '10. Changes to This Policy',
        b: 'If this policy changes, the changes will be announced on this page at least 7 days before they take effect.\nThis policy is effective as of August 3, 2026. (Previous version effective July 11, 2026 — main change: added processing details for account sign-in, cloud save, and rankings.)',
      },
    ],
    termsSections: [
      {
        h: 'Article 1 (Purpose)',
        b: 'These Terms govern the conditions and procedures for using the games and related services ("the Service") provided by R Games ("the Company"), and the rights, obligations, and responsibilities of the Company and users.',
      },
      {
        h: 'Article 2 (Definitions)',
        b: '• "Service" means the games and ancillary services provided by the Company on mobile devices and other platforms.\n• "User" means a person who uses the Service under these Terms.\n• "Paid Content" means goods and items purchased for a fee within the Service.',
      },
      {
        h: 'Article 3 (Effect and Amendment of Terms)',
        b: "These Terms take effect upon being posted within the Service or on the Company's website. The Company may amend these Terms within the bounds of applicable law, announcing changes at least 7 days before they take effect (30 days for changes unfavorable to users).",
      },
      {
        h: 'Article 4 (Provision and Changes of Service)',
        b: 'The Company aims to provide the Service 24 hours a day, year round. However, all or part of the Service may be temporarily suspended for system maintenance, server failure, or other operational needs, with prior notice where possible. The Company may modify game content (balance, events, etc.) at any time.',
      },
      {
        h: 'Article 5 (Paid Content, Payment, and Refunds)',
        b: "Purchases and payments for Paid Content follow the payment methods and policies of each app market (Google Play, ONE store, App Store).\nCancellations and refunds are handled in accordance with applicable laws and each app market's refund policy.\nRefunds may be limited for Paid Content that has already been used or where withdrawal is restricted by law.",
      },
      {
        h: 'Article 6 (User Obligations)',
        b: "Users must not:\n• Use the Service through abnormal means (hacking, macros, abuse, etc.)\n• Copy, modify, or distribute the Service's source code or data without authorization\n• Infringe the rights of the Company or third parties, or interfere with Service operations\nThe Company may restrict Service use in case of violations.",
      },
      {
        h: 'Article 7 (Intellectual Property)',
        b: "Copyrights and other intellectual property rights in the Service and its content belong to the Company. Users may not use them for commercial purposes or allow third parties to use them without the Company's prior consent.",
      },
      {
        h: 'Article 8 (Limitation of Liability)',
        b: 'To the extent permitted by applicable law, the Company is not liable for failures caused by force majeure, causes attributable to the user, or interruptions of services provided free of charge. The Company is not responsible for any expected profits users fail to obtain through the Service.',
      },
      {
        h: 'Article 9 (Governing Law and Jurisdiction)',
        b: 'These Terms are interpreted in accordance with the laws of the Republic of Korea. Disputes arising between the Company and users regarding the Service shall be brought before the competent court under the Civil Procedure Act of Korea.',
      },
      {
        h: 'Addendum',
        b: 'These Terms are effective as of July 11, 2026.\nContact: cs.team@rgames.co.kr',
      },
    ],
  },
};
