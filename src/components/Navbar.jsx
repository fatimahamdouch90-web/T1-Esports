import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={styles.nav} className="relative z-[999]">
      <Link to="/" className="flex items-center  w-16">
              <img src="./assets/T1Logo.png" className=" h-[150px]"/>
        </Link>

      <div style={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/teams">Teams</Link>
        <Link to="/career">Career</Link>
        <Link to="/about">About</Link>
      </div>
      
      <div>
        <button className="bg-[#730606] rounded-2xl p-2">Join Us</button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 40px",
    color: "white",
    marginTop: "-40px",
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
