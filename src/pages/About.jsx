import React, { useState } from "react";
import { motion } from "framer-motion";

export default function About() {
  const [flipped, setFlipped] = useState(null);
  const text = "THE GAME CHANGES";

  // تعريف أعضاء الفريق بشكل صحيح كمصفوفة
  const teamMembers = [
    {
  
      image: "https://i.pinimg.com/736x/5d/8b/2c/5d8b2c3967aae4b921a9c2d07fbb8dc8.jpg",
      info: "Unity, discipline, and a hunger for victory define Player 1.",
    },
    {
  
      image: "https://i.pinimg.com/1200x/3c/61/ee/3c61ee314ac6cdb29711398d0bc801f0.jpg",
      info: "A creative strategist and team motivator.",
    },
    {
  
      image: "https://i.pinimg.com/1200x/1c/d8/35/1cd835cdaa49c9d7de3752af122ae67e.jpg",
      info: "Known for precision and agility in every match.",
    },
    {
  
      image: "https://i.pinimg.com/736x/27/94/b3/2794b35761ff3b342b6f7cb5f5cc5ba1.jpg",
      info: "Brings energy and leadership to the team.",
    },
  ];

  return (
    <div className="bg-[#000000fa] text-white font-mono overflow-hidden">
      {/* =======================
          SECTION 1 – HERO
      ======================= */}
      <section
        className="min-h-screen flex items-center justify-center relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/9f/39/aa/9f39aa3dd86e3fc374763d97ca7fc8a3.jpg')",
        }}
    g
      >
        <div className="relative z-10 text-center px-6">
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex justify-center flex-wrap"
          >
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                className="text-6xl font-extrabold text-white drop-shadow font-digital m-1"
                variants={{
                  hidden: { y: -50, opacity: 0 },
                  visible: { y: 0, opacity: 1 },
                }}
                transition={{
                  delay: index * 0.05,
                  type: "spring",
                  stiffness: 300,
                }}
                whileHover={{ scale: 1.3, color: "#a855f7" }}
                animate={{
                  y: [0, -2, 2, -2, 2, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  repeatType: "loop",
                  delay: index * 0.05,
                }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <p className="mt-6 text-xl text-purple-300 font-digital">
            When T1 enters the arena
          </p>
        </div>
      </section>

      {/* =======================
          SECTION 2 – WHO WE ARE
      ======================= */}
      <section className="py-32 px-10 bgurl('">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl text-center mb-20 tracking-widest text-white"
        >
          WHO WE ARE
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-10">
          {teamMembers.map((member, i) => (
            <motion.div
              key={i}
              className="w-64 h-80 perspective cursor-pointer"
              onClick={() => setFlipped(flipped === i ? null : i)}
              whileHover={{ scale: 1.05, rotateZ: [0, 2, -2, 0] }}
            >
              <motion.div
                animate={{ rotateY: flipped === i ? 180 : 0 }}
                transition={{ duration: 0.8 }}
                className="relative w-full h-full transform-style-preserve-3d rounded-xl shadow-xl"
              >
                {/* Front */}
                <div
                  className="absolute inset-0 rounded-xl overflow-hidden bg-white flex flex-col items-center justify-center"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-600 object-cover"
                  />
                  <span className="mt-4 text-lg font-semibold text-gray-800">
                    {member.name}
                  </span>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 rounded-xl bg-purple-800 flex items-center justify-center p-5"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <p className="text-sm text-white text-center">{member.info}</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =======================
          SECTION 3 – HISTORY
      ======================= */}
      <section className="py-32 px-10">
        <motion.h2 className="text-4xl text-center mb-24 tracking-widest">
          OUR HISTORY
        </motion.h2>

        <div className="relative max-w-4xl mx-auto flex flex-col gap-12">
          {["2013", "2016", "2019", "2023"].map((year, i) => (
            <motion.div
              key={i}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 25px rgba(168,85,247,0.7)",
              }}
              animate={{
                scale: [1, 1.03, 1],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`bg-[#0a0000ef] p-6 rounded-xl border-l-4 border-white-
                500 ${
                i === 0
                  ? "self-center"
                  : i === 1
                  ? "self-end"
                  : i === 2
                  ? "self-start"
                  : "self-end"
              }`}
            >
              <section
  className="min-h-screen bg-cover bg-center"
  style={{
    backgroundImage:
        "url('https://i.pinimg.com/736x/ea/68/fa/ea68fa7f19dbd102dd172c1109777419.jpg')",
  }}
>
</section>
              <h3 className="text-xl text-purple-300">{year}</h3>
              <p className="text-sm text-gray-300 mt-2">
                Championships, dominance, and legendary moments.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =======================
          SECTION 4 – GAMES
      ======================= */}
      <section className="py-32 px-10 bg-[#3a0000]">
        <motion.h2 className="text-4xl text-center mb-20 tracking-widest">
          OUR GAMES
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-12">
          {["LoL", "Valorant", "PUBG", "Fortnite"].map((game, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.15, rotate: 2 }}
              transition={{ duration: 0.3 }}
              className="w-56 h-56 bg-[#2a0000] rounded-xl flex flex-col items-center justify-center border border-purple-600 shadow-lg"
            >
              <div className="w-24 h-24 bg-purple-700 rounded-full mb-4">
                {/* مكان صورة اللعبة */}
              </div>
              <span className="text-lg">{game}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =======================
          SECTION 5 – GOALS + FOOTER ICONS
      ======================= */}
      <section className="py-32 px-10">
        <motion.h2 className="text-4xl text-center mb-16 tracking-widest">
          OUR GOALS
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-2xl mx-auto text-center text-gray-300 mb-20"
        >
          To shape the future of esports, inspire generations,
          and remain the symbol of digital dominance.
        </motion.p>

        <div className="flex justify-center gap-10">
          {["🎮", "🔥", "⚔️", "🏆"].map((icon, i) => (
            <motion.div
              key={i}
              whileHover={{
                y: -15,
                rotate: 10,
                scale: 1.2,
              }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-4xl cursor-pointer"
            >
              {icon}
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
