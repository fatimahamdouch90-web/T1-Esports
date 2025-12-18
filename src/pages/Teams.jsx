import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Users, Trophy, Calendar } from 'lucide-react';
import TiltedCard from '../components/TiltedCard';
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
      { name: 'Doran', role: 'TOP', country: 'KR', image: 'https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/0aef0418-a156-44be-809e-ea3bc14f6def/Doran.png?format=1500w', },
      { name: 'Oner', role: 'JUNGLE', country: 'KR', image: 'https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/4f17e9d7-e7aa-4b43-b2a6-9fb833a83821/Oner.png?format=1500w', },
      { name: 'Faker', role: 'MID', country: 'KR', image: 'https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/de78a12c-0ffc-41e4-801c-0de20505b509/Faker.png?format=1500w', },
      { name: 'Cypher', role: 'BOT', country: 'KR', image: 'https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/13650020-954b-4554-8ae0-e9e9d1ac365b/CYPHER.png?format=1500w', },
      { name: 'Keria', role: 'SUP', country: 'KR', image: 'https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/cbc62645-f9f4-464c-9ee2-8620de9b3c32/Keria.png?format=1500w', },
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
      { name: 'carpe', role: 'Duelist', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/c73821bc-988d-4e9d-8d61-ca79c2e82931/carpe.png?format=300w" },
      { name: 'Meteor', role: 'Initiator', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/0a6af347-2763-496d-b456-0e004f4ab2d4/Meteor.png?format=300w" },
      { name: 'BuZz', role: 'Controller', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/2fcc2424-5fb8-4c7b-9cc9-d82f52405f5c/BuZz.png?format=300w" },
      { name: 'Munchkin', role: 'Sentinel', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/91825ede-2d93-4b15-b654-e4081406b5e1/%EB%A8%BC%EC%B9%98%ED%82%A8.jpg?format=300w" },
      { name: 'staX', role: 'Flex', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/c8236b14-cca3-4b30-b404-f26d43007f3a/stax.png?format=300w" },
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
      { name: 'EDGE', role: 'Tekken', country: 'PK', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/91a0728d-0f5c-4a55-9051-163ee428d176/EDGE.png?format=1500w" },
      { name: 'Eyemusician', role: 'Tekken', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/d7f0bb51-d48d-4d99-a354-3565f3f27b07/Eyemusician.png?format=1500w" },
      { name: 'ZJZ', role: 'SF6', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/b6fd95b1-9c7f-468b-9a7c-95b8dc425132/ZJZ.png?format=1500w" },
      { name: 'Oil King', role: 'SF6', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/a472c6a3-4799-41cb-88f0-57fe9e7b3bbc/Oil+King.png?format=1500w" },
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
      { name: 'EEND', role: 'IGL', country: 'AU', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/9abf8b5e-6348-42a8-8323-ff2f9924776a/EEND.png?format=1500w" },
      { name: 'Type', role: 'Fragger', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/69ecbf65-1ebf-46f9-9744-a30fb49ece62/Type.png?format=1500w" },
      { name: 'Heather', role: 'Support', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/8f3d1abf-ad88-42c8-9524-6700fb37d47b/Heather.png?format=1500w" },
      { name: 'Rain1ng', role: 'Entry', country: 'KR', image:"https://images.squarespace-cdn.com/content/v1/62d09f54a49d6f1c78455cce/0f2b5d5f-c13c-4b5e-b6b4-c4f18a535ae4/Rain1ng.png?format=1500w" },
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
                  className="group cursor-target relative h-80 rounded-lg overflow-hidden border border-border hover:border-primary cursor-pointer transition-all duration-500 "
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[red]/10 to-transparent"/>
                  </div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <span className="font-orbitron text-white text-primary mb-2">
                      {team.shortName}
                    </span>
                    <h3 className="font-orbitron text-2xl font-bold mb-2 group-hover:text-[red] transition-colors">
                      {team.name}
                    </h3>
                    <p className="text-white text-sm mb-4">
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
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md overflow-y-auto pt-[100px]"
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
                <span className="text-red-500 font-orbitron text-sm tracking-wider">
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
                <h3 className="font-orbitron text-2xl font-bold mb-8">
                  {t('teams.roster')}
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 hover:text-red-600">
                  {activeTeam.players.map((player, index) => (
                    <motion.div
                      key={player.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      whileHover={{ y: -6 }}
                      className="flex flex-col items-center group "
                    >
                      {/* Player Image */}
                      <div className="w-40 h-56 overflow-hidden rounded-md bg-black">
                        <img
                          src={player.image}
                          alt={player.name}
                          className="
                            w-full h-full object-cover
                            transition-transform duration-500
                            group-hover:scale-105
                            cursor-target
                          "
                        />
                      </div>

                      {/* Player Role */}
                      <p
                        className="
                          mt-3 font-orbitron text-sm text-center
                          text-white
                          transition-colors duration-300
                          hover:text-red-600
                        "
                      >
                        {player.role}
                      </p>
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
                <h3 className="font-orbitron text-2xl font-bold mb-8 text-yellow-600">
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
                      <span className="font-orbitron text-black">{achievement}</span>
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
