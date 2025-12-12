import { useRef } from "react";
import "./styles.css";
import PlayersSection from "../components/PlayersSection";
import { HyperText } from "../../@/components/ui/hyper-text";

export default function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  return (
    <>
      <div style={styles.container} className="relative overflow-hidden">

        <video
          className="absolute inset-0 w-full h-full object-cover brightness-75"
          src="/assets/bgVideo.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-black/40" />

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

        <h1
          ref={titleRef}
          style={styles.title}
          className="animate-glow z-10 relative"
        >
          
        </h1>

        <p
          ref={subtitleRef}
          style={styles.subtitle}
          className="animate-glow z-10 relative"
        >
          
        </p>
      </div>

      <PlayersSection />
    </>
  );
}

const styles = {
  container: {
    height: "110vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    position: "relative",
    marginTop: "-180px",
  },
  title: {
    color: "white",
    fontSize: "80px",
    marginTop: "-90px",
    marginright: "20px",
  },
  subtitle: {
    fontSize: "1.5rem",
    color: "white",
    marginTop: "40px",
  },
};
