import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'kr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'HOME',
    'nav.about': 'ABOUT',
    'nav.teams': 'TEAMS',
    'nav.games': 'GAMES',
    'nav.career': 'CAREER',
    
    // Hero
    'hero.title': 'WORLD CHAMPIONS',
    'hero.subtitle': 'The Legacy of Excellence',
    'hero.description': 'T1 is more than a team. We are a dynasty built on passion, dedication, and an unwavering pursuit of greatness.',
    'hero.cta': 'EXPLORE OUR TEAMS',
    'hero.secondary': 'WATCH HIGHLIGHTS',
    
    // Home
    'home.news': 'LATEST NEWS',
    'home.news.subtitle': 'Stay updated with T1',
    'home.matches': 'UPCOMING MATCHES',
    'home.matches.subtitle': 'Next battles await',
    'home.featured': 'FEATURED PLAYERS',
    'home.featured.subtitle': 'Meet our champions',
    'home.viewAll': 'VIEW ALL',
    'home.days': 'DAYS',
    'home.hours': 'HOURS',
    'home.mins': 'MINS',
    'home.secs': 'SECS',
    
    // About
    'about.title': 'ABOUT T1',
    'about.intro': 'Founded in 2002, T1 has grown to become one of the most prestigious esports organizations in the world.',
    'about.history': 'OUR HISTORY',
    'about.history.subtitle': 'Two decades of excellence',
    'about.achievements': 'ACHIEVEMENTS',
    'about.achievements.subtitle': 'Trophies & Championships',
    'about.sponsors': 'OUR PARTNERS',
    'about.sponsors.subtitle': 'World-class partnerships',
    'about.mission': 'OUR MISSION',
    'about.mission.text': 'To be the most successful and influential esports organization in the world, inspiring millions of fans and nurturing the next generation of champions.',
    
    // Teams
    'teams.title': 'OUR TEAMS',
    'teams.subtitle': 'Champions across multiple titles',
    'teams.roster': 'CURRENT ROSTER',
    'teams.results': 'RECENT RESULTS',
    'teams.viewTeam': 'VIEW TEAM',
    
    // Games
    'games.title': 'OUR GAMES',
    'games.subtitle': 'Competing at the highest level',
    'games.highlights': 'TOURNAMENT HIGHLIGHTS',
    
    // Career
    'career.title': 'JOIN T1',
    'career.subtitle': 'Build the future of esports with us',
    'career.openings': 'CURRENT OPENINGS',
    'career.life': 'LIFE AT T1',
    'career.life.subtitle': 'More than just a workplace',
    'career.apply': 'APPLY NOW',
    'career.filter.all': 'All',
    'career.filter.engineering': 'Engineering',
    'career.filter.marketing': 'Marketing',
    'career.filter.operations': 'Operations',
    
    // Footer
    'footer.followUs': 'FOLLOW US',
    'footer.newsletter': 'NEWSLETTER',
    'footer.newsletter.placeholder': 'Enter your email',
    'footer.newsletter.button': 'SUBSCRIBE',
    'footer.rights': '© 2024 T1 Entertainment & Sports. All rights reserved.',
    
    // Common
    'common.learnMore': 'LEARN MORE',
    'common.readMore': 'READ MORE',
    'common.watchNow': 'WATCH NOW',
  },
  kr: {
    // Navigation
    'nav.home': '홈',
    'nav.about': '소개',
    'nav.teams': '팀',
    'nav.games': '게임',
    'nav.career': '채용',
    
    // Hero
    'hero.title': '월드 챔피언',
    'hero.subtitle': '우수성의 유산',
    'hero.description': 'T1은 단순한 팀이 아닙니다. 열정, 헌신, 그리고 위대함을 향한 흔들림 없는 추구로 세워진 왕조입니다.',
    'hero.cta': '팀 둘러보기',
    'hero.secondary': '하이라이트 보기',
    
    // Home
    'home.news': '최신 뉴스',
    'home.news.subtitle': 'T1 소식 받기',
    'home.matches': '예정된 경기',
    'home.matches.subtitle': '다음 전투가 기다립니다',
    'home.featured': '주요 선수',
    'home.featured.subtitle': '챔피언들을 만나보세요',
    'home.viewAll': '전체 보기',
    'home.days': '일',
    'home.hours': '시간',
    'home.mins': '분',
    'home.secs': '초',
    
    // About
    'about.title': 'T1 소개',
    'about.intro': '2002년에 설립된 T1은 세계에서 가장 권위 있는 e스포츠 조직 중 하나로 성장했습니다.',
    'about.history': '우리의 역사',
    'about.history.subtitle': '20년의 우수성',
    'about.achievements': '업적',
    'about.achievements.subtitle': '트로피 및 챔피언십',
    'about.sponsors': '파트너',
    'about.sponsors.subtitle': '세계적인 파트너십',
    'about.mission': '우리의 사명',
    'about.mission.text': '세계에서 가장 성공적이고 영향력 있는 e스포츠 조직이 되어 수백만 팬에게 영감을 주고 차세대 챔피언을 육성합니다.',
    
    // Teams
    'teams.title': '우리 팀',
    'teams.subtitle': '여러 종목의 챔피언',
    'teams.roster': '현재 로스터',
    'teams.results': '최근 결과',
    'teams.viewTeam': '팀 보기',
    
    // Games
    'games.title': '우리의 게임',
    'games.subtitle': '최고 수준에서 경쟁',
    'games.highlights': '토너먼트 하이라이트',
    
    // Career
    'career.title': 'T1과 함께',
    'career.subtitle': 'e스포츠의 미래를 함께 만들어요',
    'career.openings': '현재 채용중',
    'career.life': 'T1에서의 생활',
    'career.life.subtitle': '단순한 직장 그 이상',
    'career.apply': '지원하기',
    'career.filter.all': '전체',
    'career.filter.engineering': '엔지니어링',
    'career.filter.marketing': '마케팅',
    'career.filter.operations': '운영',
    
    // Footer
    'footer.followUs': '팔로우',
    'footer.newsletter': '뉴스레터',
    'footer.newsletter.placeholder': '이메일 입력',
    'footer.newsletter.button': '구독',
    'footer.rights': '© 2024 T1 Entertainment & Sports. 모든 권리 보유.',
    
    // Common
    'common.learnMore': '더 알아보기',
    'common.readMore': '더 읽기',
    'common.watchNow': '지금 보기',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
