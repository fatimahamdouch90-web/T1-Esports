import { useState } from "react";
import AnimatedSection from "../../@/components/AnimatedSection";
import { useLanguage } from "../contexts/LanguageContext";
import CircularGallery from "../../@/components/CircularGallery";

const players = [
  {
    name: "Faker",
    realNameEn: "Lee Sang-hyeok",
    realNameKr: "이상혁",
    role: "Mid Laner",
    game: "League of Legends",
    image: "/players/faker.jpg",
  },
  {
    name: "Gumayusi",
    realNameEn: "Lee Min-hyeong",
    realNameKr: "이민형",
    role: "Bot Laner",
    game: "League of Legends",
    image: "/players/gumayusi.jpg",
  },
  {
    name: "Keria",
    realNameEn: "Ryu Min-seok",
    realNameKr: "류민석",
    role: "Support",
    game: "League of Legends",
    image: "/players/keria.jpg",
  },
  {
    name: "Zeus",
    realNameEn: "Choi Woo-je",
    realNameKr: "최우제",
    role: "Top Laner",
    game: "League of Legends",
    image: "/players/zeus.jpg",
  },
  {
    name: "Doran",
    realNameEn: "Choi Hyeon-jun",
    realNameKr: "최현준",
    role: "Top Laner",
    game: "League of Legends",
    image: "/players/doran.jpg",
  },
];

export default function PlayersSection() {
  const { language } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const galleryItems = players.map(p => ({
    image: p.image,
    text: p.name,
  }));

  const activePlayer = players[activeIndex];

  return (
    <section className="pt-24 bg-black text-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">

        <AnimatedSection className="text-center mb-16">
          <h2 className="font-orbitron text-4xl font-bold">
            Featured Players
          </h2>
          <div className="red-line mx-auto mt-6" />
        </AnimatedSection>

        {/* INFO PANEL */}
        <div className="mb-[-100px] flex justify-center">
          <div className="
            bg-black/70 backdrop-blur-md
            border border-red-600
            rounded-xl px-10 py-6
            text-center
            shadow-[0_0_40px_rgba(255,0,0,0.4)]
            transition-all duration-500
          ">
            <h3 className="font-orbitron text-2xl text-red-500">
              {activePlayer.name}
            </h3>

            <p className="text-sm opacity-80 mt-1">
              {language === "en"
                ? activePlayer.realNameEn
                : activePlayer.realNameKr}
            </p>

            <p className="mt-3 text-xs tracking-widest uppercase opacity-70">
              {activePlayer.game} — {activePlayer.role}
            </p>
          </div>
        </div>

        {/* GALLERY */}
        <div className="relative h-[600px]">
          <CircularGallery
            items={galleryItems}
            bend={3}
            borderRadius={0.08}
            scrollEase={0.04}
            onActiveChange={setActiveIndex}
          />
        </div>

        

      </div>
    </section>
  );
}
