import { motion } from 'framer-motion';
import { Play, Trophy, Users, Calendar } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { useLanguage } from "../contexts/LanguageContext";

const games = [
  {
    id: 'lol',
    name: 'League of Legends',
    description: 'The most successful team in LoL esports history.',
    descriptionKr: 'LoL e스포츠 역사상 가장 성공적인 팀.',
    image: 'https://i.pinimg.com/736x/4b/70/d6/4b70d61c5838e945218383ed30320e07.jpg',
    stats: { titles: 15, players: 5, years: 12 },
    color: 'from-blue-600/20',
  },
  {
    id: 'valorant',
    name: 'Valorant',
    description: 'Tactical excellence in Riot\'s premier shooter.',
    descriptionKr: 'Riot의 프리미어 슈터에서 전술적 우수성.',
    image: 'https://i.pinimg.com/1200x/2a/c5/9f/2ac59fa5a3722e2cd8ddf9c430120016.jpg',
    stats: { titles: 3, players: 5, years: 4 },
    color: 'from-red-600/20',
  },
  {
    id: 'tekken',
    name: 'Tekken 8',
    description: 'Dominating the fighting game circuit.',
    descriptionKr: '격투 게임 서킷을 지배합니다.',
    image: 'https://i.pinimg.com/1200x/6c/47/c9/6c47c9610b622cdab2c100248653ed37.jpg',
    stats: { titles: 8, players: 2, years: 6 },
    color: 'from-yellow-600/20',
  },
  {
    id: 'pubg',
    name: 'PUBG',
    description: 'Battle royale champions.',
    descriptionKr: '배틀로얄 챔피언.',
    image: 'https://i.pinimg.com/736x/56/e9/67/56e967dd101a5fe1695f50274b92520d.jpg',
    stats: { titles: 4, players: 4, years: 5 },
    color: 'from-orange-600/20',
  },
  {
    id: 'dota2',
    name: 'Dota 2',
    description: 'Competing in the most prestigious MOBA.',
    descriptionKr: '가장 권위 있는 MOBA에서 경쟁.',
    image: 'https://i.pinimg.com/1200x/66/e9/37/66e9379ffd1109d833d4e33b4294bd18.jpg',
    stats: { titles: 2, players: 5, years: 3 },
    color: 'from-emerald-600/20',
  },
  {
    id: 'apex',
    name: 'Apex Legends',
    description: 'Fast-paced battle royale excellence.',
    descriptionKr: '빠른 속도의 배틀로얄 우수성.',
    image: 'https://i.pinimg.com/1200x/61/62/cc/6162ccf050c36c4e51fda40d2ea44df2.jpg',
    stats: { titles: 1, players: 3, years: 2 },
    color: 'from-purple-600/20',
  },
];

function Games() {
  const { language, t } = useLanguage(); 
  
  return (
    <div>
      <h1 className='text-4xl text-white text-center mt-[-50px] '>Games</h1>
      <section className="py-24 bg-[#000000]  relative overflow-hidden ">
        <h1 className='text-4xl text-white text-center mt-[-60px] '>Games</h1>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-white ">
            {games.map((game, index) => (
              <AnimatedSection key={game.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -10 }}
                  className="group relative h-96 rounded-lg overflow-hidden border border-border hover:border-[red] transition-all duration-500"
                    
                >
                  <div className="absolute inset-0">
                    <motion.img
                      src={game.image}
                      alt={game.name}
                      className="w-full h-full object-cover brightness-50"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    
                  </div>
                  

                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-[#c00202]">
                    <h3 className="font-orbitron text-2xl font-bold mb-2 group-hover:text-[#c26464] transition-colors">
                      {game.name}
                    </h3>

                    <p className="text-sm mb-6 text-white">
                      {language === 'en' ? game.description : game.descriptionKr}
                    </p>

                    <div className="flex items-center gap-6 text-sm text-white">
                      <span className="flex items-center gap-2 ">
                        <Trophy className="w-4 h-4 text-primary" />
                        {game.stats.titles} Titles
                      </span>
                      <span className="flex items-center gap-2 ">
                        <Users className="w-4 h-4 text-primary" />
                        {game.stats.players} Players
                      </span>
                      <span className="flex items-center gap-2 ">
                        <Calendar className="w-4 h-4 text-primary" />
                        {game.stats.years} Years
                      </span>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-primary/10 flex items-center justify-center"
                  >
                    <span className="font-orbitron text-sm font-bold px-6 py-3 bg-primary text-primary-foreground rounded-md">
                      {t('common.learnMore')}
                    </span>
                  </motion.div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
        
      </section>
    </div>
  );
}

export default Games;
