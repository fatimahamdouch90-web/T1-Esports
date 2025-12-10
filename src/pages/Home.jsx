import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Home() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  return (
    <div style={styles.container}>
      <h1 ref={titleRef} style={styles.title}>T1 Esports</h1>
      <p ref={subtitleRef} style={styles.subtitle}>Champions of the Rift.</p>
    </div>
  );
}


const styles = {
  container: {
    height: "80vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#111",
    color: "white",
  },
  title: {
    color: "#FF0033",
    fontSize: "4rem",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.2rem",
    color: "#ccc",
  },
};
