import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>T1 Esports</h2>

      <div style={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/career">Career</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px 40px",
    background: "black",
    color: "white",
    alignItems: "center",
  },
  logo: {
    color: "#FF0033",
    margin: 0,
  },
  links: {
    display: "flex",
    gap: "20px",
  },
};
