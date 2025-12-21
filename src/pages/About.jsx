import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Games from "../components/Games";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionsRef = useRef([]);

  useEffect(() => {
    sectionsRef.current.forEach((section) => {
      if (!section) return;

      gsap.fromTo(
        section,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        }
      );
    });
  }, []);

  return (
    <div className="bg-black text-white font-orbitron overflow-hidden">

      {/* ================= HERO ================= */}
      <section
        className="min-h-screen flex items-center justify-center text-center relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://i.pinimg.com/1200x/9f/39/aa/9f39aa3dd86e3fc374763d97ca7fc8a3.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/80" />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative z-10"
        >
          <h1 className="text-7xl font-extrabold tracking-widest uppercase">
            Built to <br />
            <span className="text-red-600 drop-shadow-[0_0_25px_rgba(255,0,0,0.6)]">
              Dominate
            </span>
          </h1>

          <div className="mt-10 mx-auto w-40 h-[2px] bg-red-600" />
        </motion.div>
      </section>

      {/* ================= IDENTITY ================= */}
      <section
        ref={(el) => (sectionsRef.current[0] = el)}
        className="py-32 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center"
      >
        <img
          src="https://i.pinimg.com/736x/ea/68/fa/ea68fa7f19dbd102dd172c1109777419.jpg"
          alt="Identity"
          className="
            w-full h-[420px]
            object-cover object-top
            grayscale
            border border-white/10
            cursor-target
            transition-all duration-500 ease-out
            hover:grayscale-0
            hover:scale-[1.03]
            hover:shadow-[0_20px_60px_rgba(0,0,0,0.6)]
          "
        />

        <div>
          <h2 className="text-4xl tracking-widest uppercase mb-10">
            Identity
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            Discipline defines us. Pressure sharpens us.
            Victory is not a goal — it is an expectation.
            Every move is calculated. Every match matters.
          </p>

          <p className="mt-8 text-sm tracking-widest uppercase text-gray-500">
            &gt; Precision • Discipline • Control
          </p>
        </div>
      </section>

      {/* ================= PHILOSOPHY ================= */}
      <section
        ref={(el) => (sectionsRef.current[1] = el)}
        className="py-32 px-6 bg-[#050505]"
      >
        <h2 className="text-4xl tracking-widest uppercase mb-20 text-center">
          Philosophy
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-14">
          {[
            {
              text: "Discipline over hype",
              img: "https://i.pinimg.com/736x/27/94/b3/2794b35761ff3b342b6f7cb5f5cc5ba1.jpg",
            },
            {
              text: "Process over results",
              img: "https://i.pinimg.com/736x/5d/8b/2c/5d8b2c3967aae4b921a9c2d07fbb8dc8.jpg",
            },
            {
              text: "Legacy over moments",
              img: "https://i.pinimg.com/1200x/1c/d8/35/1cd835cdaa49c9d7de3752af122ae67e.jpg",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative h-[380px] overflow-hidden border border-white/10 cursor-target"
            >
              <img
                src={item.img}
                alt=""
                className="absolute inset-0 w-full h-full object-cover grayscale scale-105 group-hover:grayscale-0 group-hover:scale-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/70" />
              <p className="relative z-10 h-full flex items-center justify-center text-xl uppercase tracking-widest text-center px-4">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LEGACY (UPGRADED) ================= */}
      <section
        ref={(el) => (sectionsRef.current[2] = el)}
        className="relative py-32 px-6 max-w-5xl mx-auto"
      >
        {/* Ambient glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.08),transparent_70%)]" />

        <h2 className="text-4xl tracking-widest uppercase mb-20 text-center">
          Legacy
        </h2>

        {/* Cinematic image */}
        <div className="relative group mb-20 overflow-hidden border border-white/10 rounded-lg">
          <img
            src="https://i.pinimg.com/1200x/3c/61/ee/3c61ee314ac6cdb29711398d0bc801f0.jpg"
            alt="Legacy"
            className="
              w-full h-[400px]
              object-cover object-top
              grayscale scale-110
              transition-all duration-[1200ms] ease-out
              group-hover:grayscale-0
              group-hover:scale-100
            "
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[inset_0_0_80px_rgba(255,0,0,0.35)] pointer-events-none" />
        </div>

        {/* Timeline */}
        {[
          "Founded with one purpose.",
          "Forged in elite competition.",
          "Recognized worldwide.",
          "Still rising.",
        ].map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" }}
            className="flex items-center gap-6 mb-10"
          >
            <span className="text-red-600 font-extrabold text-xl">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 bg-white/20" />
            <p className="text-gray-300 tracking-wide text-lg">
              {text}
            </p>
          </motion.div>
        ))}
      </section>

      {/* ================= FINAL ================= */}
      <section className="relative pt-48 pb-64 text-center px-6 overflow-hidden">

        {/* Ambient red pulse */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.12),transparent_70%)]" />

        {/* Slow moving noise / depth */}
        <div className="absolute inset-0 -z-20 opacity-[0.03] bg-[url('/noise.png')]" />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-[0.25em] uppercase leading-tight"
          >
            This is not a team.
          </motion.p>

          {/* Impact line */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "140px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="mx-auto my-10 h-[2px] bg-red-600"
          />

          {/* Final statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 1 }}
            className="text-6xl md:text-7xl font-extrabold tracking-widest uppercase text-red-600 drop-shadow-[0_0_30px_rgba(255,0,0,0.6)]"
          >
            This is a standard.
          </motion.p>
        </motion.div>

        {/* Subtle breathing glow */}
        <motion.div
          className="absolute inset-0 -z-30"
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,0,0,0.15), transparent 70%)",
          }}
        />
      </section>

    </div>
  );
}
