import React, { useEffect, useRef,  useState } from "react";
import { FaCrown, FaTrophy, FaMedal, FaAward } from "react-icons/fa";
import CountUp from "react-countup";
import gsap from "gsap/all";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { motion } from "framer-motion";






gsap.registerPlugin(SplitText, ScrollTrigger);


function Career() {

const [showFakerVideo, setShowFakerVideo] = useState(false);
const fakerImgRef = useRef(null);
const fakerVideoRef = useRef(null);

const handleFakerClick = () => {
  setShowFakerVideo(true);

  const tl = gsap.timeline();

  tl.fromTo(
    fakerImgRef.current,
    { scale: 1 },
    { scale: 1.2, duration: 0.6, ease: "power3.out" }
  ).fromTo(
    fakerVideoRef.current,
    { opacity: 0, scale: 0.95 },
    { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" },
    "-=0.4"
  );
};

const handleCloseVideo = () => {
  const tl = gsap.timeline({
    onComplete: () => setShowFakerVideo(false),
  });

  tl.to(fakerVideoRef.current, {
    opacity: 0,
    scale: 0.95,
    duration: 0.4,
    ease: "power2.in",
  }).to(
    fakerImgRef.current,
    {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: "power2.out",
    },
    "-=0.2"
  );
};


  const achievements = [
    {
      year: "2013",
      text: "Faker debuts on SKT T1 and wins his first World Championship.",
      img: "https://cdn.sanity.io/images/zoz4y99f/production/8ae7e7ab731f7a87b8449bf8ba8680ec49a4423e-1366x768.jpg",
    },
    {
      year: "2014",
      text: "SKT misses Worlds, but Faker becomes the face of global esports.",
      img: "https://www.dexerto.com/cdn-image/wp-content/uploads/2024/10/01/Faker-wins-worlds-2023.jpg?width=1200&quality=75&format=auto",
    },
    {
      year: "2015",
      text: "T1 wins their 2nd World Championship in dominant fashion.",
      img: "./assets/image.jpg",
    },
    {
      year: "2016",
      text: "Back-to-back Worlds champions — Faker becomes 3× World Champion.",
      img: "https://apicms.thestar.com.my/uploads/images/2025/11/10/3614864.webp",
    },
    {
      year: "2017",
      text: "T1 reaches Worlds Finals for the fourth time.",
      img: "https://i.pinimg.com/736x/07/a9/ca/07a9cab42f98833f92bcb52b757d0222.jpg",
    },
    {
      year: "2018",
      text: "Rebuild era — T1 restructures team around Faker.",
      img: "https://koreajoongangdaily.joins.com/data/photo/2025/11/10/331de043-e823-4e0f-930b-288b72dae9c2.jpg",
    },
    {
      year: "2019",
      text: "T1 wins LCK Spring and reaches Worlds Semifinals.",
      img: "https://s.yimg.com/ny/api/res/1.2/q.bk8eK2z3M0cNYkBVBWGg--/YXBwaWQ9aGlnaGxhbmRlcjt3PTEyNDI7aD02OTk7Y2Y9d2VicA--/https://s.yimg.com/os/creatr-uploaded-images/2022-04/16684350-b2b1-11ec-bf7b-b6dd90b2f396",
    },
    {
      year: "2020",
      text: "T1 continues domestic dominance with strong LCK performance.",
      img: "https://wimg.heraldcorp.com/content/default/2020/04/26/20200426000174_0.jpg",
    },
    {
      year: "2021",
      text: "New young roster reaches Worlds Semifinals.",
      img: "https://www.dexerto.com/cdn-image/wp-content/uploads/2023/12/22/T1-Faker-decided-to-change-his-Worlds-2023-skin.jpg",
    },
    {
      year: "2022",
      text: "Historic 26–2 Spring Split and Worlds Finals appearance.",
      img: "https://www.dexerto.com/cdn-image/wp-content/uploads/articles/skt_win_lck_spring_2019.jpg?width=1200&quality=75&format=auto",
    },
    {
      year: "2023",
      text: "T1 wins 4th Worlds title — Faker becomes the only 4× World Champion.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg6oh6CyEdSCG37WvQiDC5e5vTbaWGHE7LNA&s",
    },
    {
      year: "2024",
      text: "T1 continues top-tier international performance.",
      img: "https://lgaming.ma/wp-content/uploads/2024/11/LeagueOfLegends_Worlds2024_MediaDay_T1_SummonersCup-1024x576-1.jpg",
    },
  ];

  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const items = containerRef.current.querySelectorAll(".timeline-item");

    items.forEach((item) => {
      gsap.fromTo(
        item,
        { autoAlpha: 0, y: 60, filter: "blur(6px)" },
        {
          autoAlpha: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    const split = new SplitText(textRef.current, { type: "lines" });

    gsap.from(split.lines, {
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
    });

    return () => split.revert();
  }, []);

  const stats = [
    { icon: <FaCrown />, number: 4, title: "World Championships", subtitle: "League of Legends" },
    { icon: <FaTrophy />, number: 11, title: "LCK Titles", subtitle: "Domestic Dominance" },
    { icon: <FaMedal />, number: 2, title: "MSI Championships", subtitle: "Mid-Season Invitational" },
    { icon: <FaAward />, number: 30, title: "Major Titles", subtitle: "Across All Competitions" },
  ];

  return (
    <div className="bg-black">
      <div className="text-white py-20 px-4 mt-[100px]">
    <h1  className="text-4xl text-center font-bold">
      A Dynasty Of <span className="text-[#870a0a]">Champions</span>
    </h1>
    <p className="mt-4 text-center px-[200px]">
      Across multiple games, <span className="text-[#870a0a] font-bold">T1</span> has won championships and gained worldwide recognition.
    </p>
  </div>

  <h4 className="text-center text-red-600 font-semibold tracking-widest">
    LEGACY & ACHIEVEMENTS
  </h4>

  {/* STATS */}
  <div className="min-h-screen text-white px-10 py-14">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <div
          key={index}
          className="group bg-[#0f0f0f] border border-red-600 rounded-xl p-6 transition-all duration-500 hover:shadow-[0_0_20px_2px_rgba(255,0,0,0.5)]"
        >
          <div className="text-4xl mb-3 group-hover:text-red-500">
            {item.icon}
          </div>
          <h2 className="text-5xl font-bold text-yellow-400">
            <CountUp end={item.number} duration={6} />
          </h2>
          <h3 className="text-xl font-semibold">{item.title}</h3>
          <p className="text-gray-400 text-sm">{item.subtitle}</p>
        </div>
      ))}
    </div>
  </div>

  {/* FAKER SECTION */}
  <div className="mt-[-100px] px-4 text-white flex ">
    <div className="mx-auto w-80 mt-[-100px] relative overflow-hidden">

  <img
    ref={fakerImgRef}
    src="./assets/faker.png"
    alt="Faker"
    onClick={handleFakerClick}
    className="w-full hover:scale-105 transition cursor-pointer"
  />

  {showFakerVideo && (
    <>
      <video
        ref={fakerVideoRef}
        src="./assets/faker.mp4"   // 🔴 بدّلي path حسب الفيديو ديالك
        autoPlay
        controls
        className="absolute inset-0 w-full h-full object-cover rounded-lg"
      />

      {/* ❌ CLOSE BUTTON */}
      <button
        onClick={handleCloseVideo}
        className="absolute top-3 right-3 z-20 bg-black/70 text-white w-9 h-9 rounded-full flex items-center justify-center hover:bg-red-600 transition"
      >
        ✕
      </button>
    </>
  )}
</div>


    <div className="text-center mt-6">
      <h2 className="text-2xl font-bold">
        Lee <span className="text-red-600">"Faker"</span> Sang-hyeok
      </h2>
      <h3 className="text-gray-400">3x World Champion | Mid Laner</h3>
      <p className="mt-4 max-w-3xl mx-auto" ref={textRef}>
       Lee "Faker" Sang-hyeok is widely regarded as the greatest League of Legends player of all time. Since joining T1 in 2013, he has redefined competitive gaming with his unmatched mechanical skill, strategic insight, and consistency under pressure. Faker's innovative plays, iconic outplays, and dedication to excellence have not only led T1 to multiple World Championships but have also arose an entire generation of esports players around the world. Beyond his victories, Faker embodies the spirit of perseverance,professionalism, and passion, making him a true legend in the history of esports
      </p>
    </div>
  </div>
      {/* === CONTENT ABOVE UNCHANGED === */}

      <div className="bg-black text-white py-20" ref={containerRef}>
        <h2 className="text-4xl font-bold text-center mb-12">
          T1 <span className="text-red-600">Legacy Timeline</span>
        </h2>

        <div className="relative w-full max-w-4xl mx-auto">
          <div className="absolute left-1/2 top-0 h-full w-1 bg-red-600 -translate-x-1/2 opacity-80"></div>

          <div className="space-y-24">
            {achievements.map((item, i) => {
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={i}
                  className={`timeline-item relative w-full flex ${
                    isLeft ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`w-[45%] bg-[#0f0f0f] border border-gray-800 rounded-2xl p-6 shadow-lg ${
                      isLeft ? "mr-12" : "ml-12"
                    }`}
                  >
                    <img
                      src={item.img}
                      alt={item.year}
                      className="w-full h-44 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-red-500 font-bold text-xl">{item.year}</h3>
                    <p className="text-gray-300 mt-2">{item.text}</p>
                  </div>

                  <div className="absolute left-1/2 top-10 -translate-x-1/2 w-6 h-6 bg-red-600 rounded-full shadow-[0_0_18px_rgba(255,0,0,0.7)]"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Career;
