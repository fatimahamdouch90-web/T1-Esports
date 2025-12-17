import { useRef, useLayoutEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "../styles/intro.css";
import { HyperText } from "../../@/components/ui/hyper-text";
import Loader from "../components/Loader";
import PlayersSection from "../components/PlayersSection";
import Games from "../components/Games";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const contentRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useLayoutEffect(() => {
    if (!isLoaded) return;
  
    const container = containerRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    const navbar = document.getElementById("main-navbar");

if (navbar) {
  gsap.fromTo(
    navbar,
    { opacity: 0, x: 60 },
    {
      opacity: 1,
      x: 0,
      duration: 0.6,
      ease: "power3.out",
      scrollTrigger: {
        trigger: content, // second banner
        start: "top center",
        toggleActions: "play none none reverse",
      },
    }
  );
}
  
    if (!container || !video || !content) return;
  
    const ctx = gsap.context(() => {
      video.currentTime = 0;
      video.play().catch(() => {});
  
      gsap.set(video, { opacity: 1 });
      gsap.set(content, {
        scale: 1,
        y: 0,
        opacity: 1,
        transformOrigin: "50% 50%",
      });
  
      gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=180%",
          scrub: true,
          pin: true,
          pinSpacing: true,
        },
      })
      .to(video, {
        opacity: 0,
        duration: 0.4,
        ease: "none",
      }, 0)
      .to(content, {
        scale: 0.009,
        y: -200,
        ease: "power3.inOut",
      }, 0);
    }, container);
  
    return () => ctx.revert();
  }, [isLoaded]);
  

  return (
    <>
      {!isLoaded && <Loader />}
      <section ref={containerRef} className="intro-container relative overflow-hidden" style={{ visibility: isLoaded ? "visible" : "hidden" }}>
        <video
          ref={videoRef}
          className="intro-video"
          src="/assets/bgVideo.mp4"
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          onCanPlayThrough={() => setIsLoaded(true)}
        />

        <div ref={contentRef} className="intro-content second-banner">
          <img
            src="/assets/HeroBg.png"
            className="intro-banner"
            alt="Logo"
          />
          {/* <h1 className="intro-title">World Champions</h1>
          <p className="intro-subtitle">
            Built for legends.
          </p> */}
        </div>
      </section>

      {isLoaded && (
        <>
          <PlayersSection />
          <Games />
        </>
      )}
    </>
  );
}

