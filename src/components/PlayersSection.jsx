import PlayerCard from "./PlayerCard";
import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "../contexts/LanguageContext";


const players = [
  {
    id: 1,
    name: "Faker",
    realNameEn: "Lee Sang-hyeok",
    realNameKr: "이상혁",
    roleEn: "Mid Laner",
    roleKr: "미드 라이너",
    game: "League of Legends",
    image:
      "https://i.pinimg.com/736x/4c/1e/07/4c1e079fce07ac7b376cadaaf7f6db59.jpg",
  },
  {
    id: 2,
    name: "Gumayusi",
    realNameEn: "Lee Min-hyeong",
    realNameKr: "이민형",
    roleEn: "Bot Laner",
    roleKr: "원거리 딜러",
    game: "League of Legends",
    image:
      "https://i.pinimg.com/1200x/52/95/07/529507c049c0f0279c8e593780a1d925.jpg",
  },
  {
    id: 3,
    name: "Keria",
    realNameEn: "Ryu Min-seok",
    realNameKr: "류민석",
    roleEn: "Support",
    roleKr: "서포터",
    game: "League of Legends",
    image:
      "https://i.pinimg.com/1200x/a1/24/55/a124555e10f44a058dfeef0735a44111.jpg",
  },
  {
    id: 4,
    name: "Zeus",
    realNameEn: "Choi Woo-je",
    realNameKr: "최우제",
    roleEn: "Top Laner",
    roleKr: "탑 라이너",
    game: "League of Legends",
    image:
      "https://i.pinimg.com/736x/62/7b/f1/627bf1a45cee18c1935b2e1c855474b6.jpg",
  },
];

export default function PlayersSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24  relative overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-30 pointer-events-none">
        <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} />
      </div>

      <div className="container mx-auto px-4 relative z-10 ">
        <AnimatedSection className="text-center mb-16 ">
          <span className="inline-block font-orbitron text-sm tracking-[0.2em]  mb-4">
            {t("home.featured.subtitle")}
          </span>
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold">
            {t("home.featured")}
          </h2>
          <div className="red-line mx-auto mt-6" />
        </AnimatedSection>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
          {players.map((player, i) => (
            <PlayerCard
              key={player.id}
              delay={i * 0.1}
              {...player}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
