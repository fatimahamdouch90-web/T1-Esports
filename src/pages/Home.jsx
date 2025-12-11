import { useRef } from "react";
import "./styles.css"; // Make sure to import the CSS

export default function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  return (
    <div style={styles.container}>
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(hsl(0, 0%, 30%) 1px, transparent 1px),
                            linear-gradient(90deg, hsl(0, 0%, 30%) 1px, transparent 1px) bg-url(./assets/background(2).jpg)`,
          backgroundSize: "100px 80px",
        }}
      />
      <h1
        ref={titleRef}
        style={styles.title}
        className="font-orbitron text-5xl animate-glow"
      >
        THE LEGENDS
      </h1>
      <p ref={subtitleRef} style={styles.subtitle} className=" animate-glow mt-3.5 mr-[300px]">
        Champions of 
      </p>
      <p className="ml-[400px] mt-[-27px] animate-glow">E-Sports</p>
    </div>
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
    backgroundSize: "cover",
    marginTop: "-170px",
    backgroundImage: "url(./assets/T1banner.png)",
    backgroundrepeat: "no-repeat",
  },
  title: {
    color: "white",
    fontSize: "6rem",
    marginTop: "-200px",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "white",
  },
};
