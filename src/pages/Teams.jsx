import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Users, Trophy, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../../@/components/Layout';
import AnimatedSection from '../../@/components/AnimatedSection';
import { useLanguage } from '../contexts/LanguageContext';

const teams = [
  {
    id: 'lol',
    name: 'League of Legends',
    shortName: 'LoL',
    description: 'The flagship team of T1, featuring legendary players.',
    descriptionKr: 'T1의 대표 팀, 전설적인 선수들이 함께합니다.',
    image: 'https://i.pinimg.com/736x/4b/70/d6/4b70d61c5838e945218383ed30320e07.jpg',
    players: [
      { name: 'Zeus', role: 'Top', country: 'KR' },
      { name: 'Oner', role: 'Jungle', country: 'KR' },
      { name: 'Faker', role: 'Mid', country: 'KR' },
      { name: 'Gumayusi', role: 'Bot', country: 'KR' },
      { name: 'Keria', role: 'Support', country: 'KR' },
    ],
    achievements: ['5x World Champions', '10x LCK Champions'],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    shortName: 'VAL',
    description: 'Competing at the highest level in tactical shooters.',
    descriptionKr: '전술 슈팅 게임에서 최고 수준으로 경쟁합니다.',
    image: 'https://i.pinimg.com/1200x/2a/c5/9f/2ac59fa5a3722e2cd8ddf9c430120016.jpg',
    players: [
      { name: 'carpe', role: 'Duelist', country: 'KR' },
      { name: 'Meteor', role: 'Initiator', country: 'KR' },
      { name: 'xeta', role: 'Controller', country: 'KR' },
      { name: 'Munchkin', role: 'Sentinel', country: 'KR' },
      { name: 'Sayaplayer', role: 'Flex', country: 'KR' },
    ],
    achievements: ['VCT Pacific Champions', 'Masters Tokyo Finalists'],
  },
  {
    id: 'fighting',
    name: 'Fighting Games',
    shortName: 'FGC',
    description: 'Dominating the fighting game community worldwide.',
    descriptionKr: '전 세계 격투 게임 커뮤니티를 지배합니다.',
    image: 'https://i.pinimg.com/1200x/6c/47/c9/6c47c9610b622cdab2c100248653ed37.jpg',
    players: [
      { name: 'Arslan Ash', role: 'Tekken', country: 'PK' },
      { name: 'JDCR', role: 'Tekken', country: 'KR' },
      { name: 'Infiltration', role: 'SF6', country: 'KR' },
    ],
    achievements: ['EVO Champions', 'TWT Finals Winners'],
  },
  {
    id: 'pubg',
    name: 'PUBG',
    shortName: 'PUBG',
    description: 'Battle royale excellence in competitive PUBG.',
    descriptionKr: '경쟁 PUBG에서 배틀로얄의 우수성을 보여줍니다.',
    image: 'https://i.pinimg.com/736x/56/e9/67/56e967dd101a5fe1695f50274b92520d.jpg',
    players: [
      { name: 'TGLTN', role: 'IGL', country: 'AU' },
      { name: 'Starlord', role: 'Fragger', country: 'KR' },
      { name: 'Adder', role: 'Support', country: 'KR' },
      { name: 'Seoul', role: 'Entry', country: 'KR' },
    ],
    achievements: ['PGC 2022 Champions', 'PWS Champions'],
  },
];

const Teams = () => {
  const { language, t } = useLanguage();
  const [selectedTeam, setSelectedTeam] = useState(null);

  const activeTeam = teams.find(team => team.id === selectedTeam);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container mx-auto px-4 relative z-10">
          <AnimatedSection className="text-center max-w-4xl mx-auto ">
            <span className="inline-block font-orbitron text-sm tracking-[0.3em]  mb-4">
              {t('teams.subtitle')}
            </span>
            <h1 className="font-orbitron text-5xl md:text-6xl font-bold mb-6 text-glow">
              {t('teams.title')}
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Teams Grid */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
            {teams.map((team, index) => (
              <AnimatedSection key={team.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  onClick={() => setSelectedTeam(team.id)}
                  className="group cursor-target relative h-80 rounded-lg overflow-hidden border border-border hover:border-primary cursor-pointer transition-all duration-500"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <motion.img
                      src={team.image}
                      alt={team.name}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#420303] via-[red]/20 to-transparent"/>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <span className="font-orbitron text-white text-primary mb-2">
                      {team.shortName}
                    </span>
                    <h3 className="font-orbitron text-2xl font-bold mb-2 group-hover:text-[red] transition-colors">
                      {team.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {language === 'en' ? team.description : team.descriptionKr}
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {team.players.length} Players
                      </span>
                      <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Trophy className="w-4 h-4" />
                        {team.achievements.length} Titles
                      </span>
                    </div>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="absolute top-8 right-8"
                  >
                    <ChevronRight className="w-8 h-8 text-primary" />
                  </motion.div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Detail Modal */}
      <AnimatePresence>
        {selectedTeam && activeTeam && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md overflow-y-auto"
          >
            <div className="container mx-auto px-4 py-20">
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => setSelectedTeam(null)}
                className="mb-8 font-orbitron text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                ← Back to Teams
              </motion.button>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <span className="text-primary font-orbitron text-sm tracking-wider">
                  {activeTeam.shortName}
                </span>
                <h2 className="font-orbitron text-4xl md:text-5xl font-bold mt-2 mb-4">
                  {activeTeam.name}
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl">
                  {language === 'en' ? activeTeam.description : activeTeam.descriptionKr}
                </p>
              </motion.div>

              {/* Roster */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-16"
              >
                <h3 className="font-orbitron text-2xl font-bold mb-8 text-primary">
                  {t('teams.roster')}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                  {activeTeam.players.map((player, index) => (
                    <motion.div
                      key={player.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ 
                        y: -10,
                        rotateY: 180,
                        transition: { duration: 0.6 }
                      }}
                      className="relative aspect-[3/4] bg-secondary rounded-lg border border-border overflow-hidden group"
                      style={{ perspective: '1000px' }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 border border-primary">
                          <span className="font-orbitron text-lg font-bold text-primary">
                            {player.name.charAt(0)}
                          </span>
                        </div>
                        <h4 className="font-orbitron text-lg font-bold text-center">
                          {player.name}
                        </h4>
                        <span className="text-sm text-primary">{player.role}</span>
                        <span className="text-xs text-muted-foreground mt-2">
                          {player.country}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Achievements */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-16"
              >
                <h3 className="font-orbitron text-2xl font-bold mb-8 text-primary">
                  {t('about.achievements')}
                </h3>
                <div className="flex flex-wrap gap-4">
                  {activeTeam.achievements.map((achievement, index) => (
                    <motion.div
                      key={achievement}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className="flex items-center gap-3 px-6 py-4 bg-secondary rounded-lg border border-border"
                    >
                      <Trophy className="w-5 h-5 text-primary" />
                      <span className="font-orbitron text-sm">{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Teams;
