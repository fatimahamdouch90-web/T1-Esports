import { useRef } from "react";
import "./styles.css";
import PlayersSection from "../components/PlayersSection";
import { HyperText } from "../../@/components/ui/hyper-text";
import Games from "../components/Games";

export default function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  return (
    <>
      <div style={styles.container} className="relative overflow-hidden">

        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/assets/bgVideo.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-black/50" />

        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(hsl(0, 0%, 30%) 1px, transparent 1px),
              linear-gradient(90deg, hsl(0, 0%, 30%) 1px, transparent 1px)
            `,
            backgroundSize: "100px 80px",
          }}
        />

        <div className="relative z-20 bg-black/10 backdrop-blur-md rounded-xl px-20 py-10 max-w-[500px] text-center shadow-2xl border border-[red]/10 w-full ">
          <h1
            ref={titleRef}
            style={styles.title}
            className="animate-glow mb-4"
          >
            <HyperText>THE WORLD’S LEGENDS</HyperText>
          </h1>

          <p
            ref={subtitleRef}
            style={styles.subtitle}
            className="text-gray-300"
          >
            Discover the legacy of T1 — home to esports legends, iconic victories,
            and the future of competitive gaming.
          </p>
        </div>

      </div>

      <PlayersSection />
      <Games />
    </>
  );
}

const styles = {
  container: {
    height: "110vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    position: "relative",
    marginTop: "-180px",
  },
  title: {
    color: "white",
    fontSize: "64px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    lineHeight: "1.7",
  },
};
