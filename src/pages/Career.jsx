import React, { useEffect, useRef, useState } from "react";
import { FaCrown, FaTrophy, FaMedal, FaAward } from "react-icons/fa";
import CountUp from "react-countup";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger, SplitText);

function Career() {
  const [showFakerVideo, setShowFakerVideo] = useState(false);
  const fakerImgRef = useRef(null);
  const fakerVideoRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);

  /* ================= FAKER VIDEO ================= */
  const handleFakerClick = () => {
    setShowFakerVideo(true);

    gsap.timeline()
      .to(fakerImgRef.current, {
        scale: 1.15,
        duration: 0.6,
        ease: "power3.out",
      })
      .fromTo(
        fakerVideoRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );
  };

  const handleCloseVideo = () => {
    gsap.timeline({
      onComplete: () => setShowFakerVideo(false),
    })
      .to(fakerVideoRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(
        fakerImgRef.current,
        { scale: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      );
  };

  /* ================= TIMELINE DATA ================= */
  const achievements = [
    { year: "2013", text: "Faker debuts on SKT T1 and wins his first World Championship.", img: "https://cdn.sanity.io/images/zoz4y99f/production/8ae7e7ab731f7a87b8449bf8ba8680ec49a4423e-1366x768.jpg" },
    { year: "2014", text: "SKT misses Worlds, but Faker becomes the face of global esports.", img: "https://www.dexerto.com/cdn-image/wp-content/uploads/2024/10/01/Faker-wins-worlds-2023.jpg" },
    { year: "2015", text: "T1 wins their 2nd World Championship in dominant fashion.", img: "./assets/image.jpg" },
    { year: "2016", text: "Back-to-back Worlds champions — Faker becomes 3× World Champion.", img: "https://apicms.thestar.com.my/uploads/images/2025/11/10/3614864.webp" },
    { year: "2017", text: "T1 reaches Worlds Finals for the fourth time.", img: "https://i.pinimg.com/736x/07/a9/ca/07a9cab42f98833f92bcb52b757d0222.jpg" },
    { year: "2018", text: "Rebuild era — T1 restructures team around Faker.", img: "https://koreajoongangdaily.joins.com/data/photo/2025/11/10/331de043-e823-4e0f-930b-288b72dae9c2.jpg" },
    { year: "2019", text: "T1 wins LCK Spring and reaches Worlds Semifinals.", img: "https://s.yimg.com/ny/api/res/1.2/q.bk8eK2z3M0cNYkBVBWGg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD02OTk7Y2Y9d2VicA--/https://s.yimg.com/os/creatr-uploaded-images/2022-04/16684350-b2b1-11ec-bf7b-b6dd90b2f396" },
    { year: "2020", text: "T1 continues domestic dominance with strong LCK performance.", img: "https://wimg.heraldcorp.com/content/default/2020/04/26/20200426000174_0.jpg" },
    { year: "2021", text: "New young roster reaches Worlds Semifinals.", img: "https://www.dexerto.com/cdn-image/wp-content/uploads/2023/12/22/T1-Faker-decided-to-change-his-Worlds-2023-skin.jpg" },
    { year: "2022", text: "Historic 26–2 Spring Split and Worlds Finals appearance.", img: "https://www.dexerto.com/cdn-image/wp-content/uploads/articles/skt_win_lck_spring_2019.jpg" },
    { year: "2023", text: "T1 wins 4th Worlds title — Faker becomes the only 4× World Champion.", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg6oh6CyEdSCG37WvQiDC5e5vTbaWGHE7LNA&s" },
    { year: "2024", text: "T1 continues top-tier international performance.", img: "https://lgaming.ma/wp-content/uploads/2024/11/LeagueOfLegends_Worlds2024_MediaDay_T1_SummonersCup-1024x576-1.jpg" },
  ];

  /* ================= GSAP EFFECTS ================= */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = containerRef.current.querySelectorAll(".timeline-item");

      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 60, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0)",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            },
          }
        );
      });

      const split = new SplitText(textRef.current, { type: "lines" });
      gsap.from(split.lines, {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });
    }, containerRef); // 👈 scope to this component only

    return () => ctx.revert(); // ✅ safe cleanup
  }, []);

  const stats = [
    { icon: <FaCrown />, number: 4, title: "World Championships" },
    { icon: <FaTrophy />, number: 11, title: "LCK Titles" },
    { icon: <FaMedal />, number: 2, title: "MSI Championships" },
    { icon: <FaAward />, number: 30, title: "Major Titles" },
  ];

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
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/80" />

        {/* Ambient red glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.12),transparent_70%)]" />

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 px-6"
        >
          <h1 className="text-6xl md:text-7xl font-extrabold tracking-widest uppercase leading-tight">
            A Dynasty of <br />
            <span className="text-red-600 drop-shadow-[0_0_25px_rgba(255,0,0,0.6)]">
              Champions
            </span>
          </h1>

          {/* Divider */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "160px" }}
            transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            className="mt-10 mx-auto h-[2px] bg-red-600"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1 }}
            className="mt-8 max-w-3xl mx-auto text-gray-400 text-lg leading-relaxed"
          >
            Across multiple generations,{" "}
            <span className="text-red-600 font-bold">T1</span> has defined excellence
            and rewritten esports history.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= STATS ================= */}
      <section className="px-10 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, i) => (
            <div
              key={i}
              className="bg-[#0f0f0f] border cursor-target border-red-600 rounded-xl p-6 text-center hover:shadow-[0_0_25px_rgba(255,0,0,0.6)] transition"
            >
              <div className="text-4xl mb-4 text-red-600">{item.icon}</div>
              <h2 className="text-5xl font-bold">
                <CountUp end={item.number} duration={8} />
              </h2>
              <p className="mt-2 tracking-widest uppercase text-sm text-gray-400">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= FAKER ================= */}
      <section className="py-32 px-6 text-white">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-20">

          {/* IMAGE / VIDEO */}
          <div className="relative w-80 group cursor-pointer">
            <img
              ref={fakerImgRef}
              src="./assets/faker.png"
              alt="Faker"
              onClick={handleFakerClick}
              className="w-full transition-transform duration-500 group-hover:scale-105 cursor-target"
            />

            {/* ▶ PLAY BUTTON */}
            {!showFakerVideo && (
              <div
                onClick={handleFakerClick}
                className="absolute top-4 left-4 w-14 h-14 rounded-full bg-black/70 border border-red-600 flex items-center justify-center
                          hover:bg-red-600 transition"
              >
                <span className="text-white text-xl ml-1">▶</span>
              </div>
            )}

            {showFakerVideo && (
              <>
                <iframe className="absolute inset-0 w-[90vw] h-[500px] rounded-lg z-10" width="560" height="315" src="https://www.youtube.com/embed/c17-UDay6KY?si=tX85kY8HXaiw-0jO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

                {/* CLOSE BUTTON */}
                <button
                  onClick={handleCloseVideo}
                  className="absolute top-3 right-[-55vw] z-20 bg-black/80 text-white w-9 h-9 rounded-full
                            hover:bg-red-600 transition"
                >
                  ✕
                </button>
              </>
            )}

          </div>

          {/* TEXT */}
          <div className="max-w-3xl text-center lg:text-left">
            <h2 className="text-3xl font-extrabold tracking-widest uppercase">
              Lee <span className="text-red-600">"Faker"</span> Sang-hyeok
            </h2>

            <p className="mt-2 text-gray-400 tracking-widest uppercase text-sm">
              Mid Laner · 4× World Champion
            </p>

            <p
              ref={textRef}
              className="mt-6 text-gray-300 leading-relaxed"
            >
              Lee "Faker" Sang-hyeok is widely regarded as the greatest League of Legends
              player of all time. Since joining T1 in 2013, he has defined excellence
              through discipline, consistency, and unmatched competitive intelligence.
              More than trophies, Faker represents longevity, professionalism, and legacy.
            </p>
          </div>

        </div>
      </section>


      {/* ================= TIMELINE ================= */}
      <section ref={containerRef} className="py-32">
        <h2 className="text-4xl font-bold text-center mb-20">
          Legacy <span className="text-red-600">Timeline</span>
        </h2>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 top-0 h-full w-1 bg-red-600 -translate-x-1/2" />

          <div className="space-y-24">
            {achievements.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`timeline-item flex ${left ? "justify-start" : "justify-end"
                    }`}
                >
                  <div className="w-[45%] bg-[#0f0f0f] border border-gray-800 rounded-xl p-6 cursor-target">
                    <img
                      src={item.img}
                      alt={item.year}
                      className="w-full h-44 object-cover rounded mb-4"
                    />
                    <h3 className="text-red-600 font-bold">{item.year}</h3>
                    <p className="text-gray-300 mt-2">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* ================= CONCLUSION ================= */}
      <section className="relative pt-48 pb-64 text-center px-6 overflow-hidden">

        {/* Ambient glow */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.15),transparent_70%)]" />

        {/* Soft vignette */}
        <div className="absolute inset-0 -z-20 bg-gradient-to-t from-black via-transparent to-black" />

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative"
        >
          {/* Upper statement */}
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-4xl md:text-5xl font-extrabold tracking-[0.2em] uppercase"
          >
            This legacy
          </motion.p>

          {/* Divider */}
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "140px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            className="mx-auto my-10 h-[2px] bg-red-600"
          />

          {/* Final punch */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-widest uppercase leading-tight"
          >
            Is still being{" "}
            <span className="text-red-600 drop-shadow-[0_0_30px_rgba(255,0,0,0.6)]">
              written.
            </span>
          </motion.p>
        </motion.div>

        {/* Breathing glow */}
        <motion.div
          className="absolute inset-0 -z-30"
          animate={{ opacity: [0.12, 0.25, 0.12] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at center, rgba(255,0,0,0.2), transparent 70%)",
          }}
        />
      </section>

    </div>
  );
}

export default Career;
