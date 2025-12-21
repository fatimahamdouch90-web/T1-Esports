import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      className="
        absolute top-0 left-0 w-full z-[999]
        px-6 h-20
        flex items-center justify-between
        bg-grey/10 backdrop-blur-[4px]
        pointer-events-auto
      "
    >
      <Link to="/" className="flex items-center w-16">
        <img
          src="/assets/T1Logo.png"
          className="h-[150px]"
          alt="T1 Logo"
        />
      </Link>

      <div className="flex gap-6 text-white font-medium">
        <Link to="/" className="hover:text-red-500 transition cursor-target">Home</Link>
        <Link to="/teams" className="hover:text-red-500 transition cursor-target">Teams</Link>
        <Link to="/career" className="hover:text-red-500 transition cursor-target">Career</Link>
        <Link to="/about" className="hover:text-red-500 transition cursor-target">About</Link>
      </div>

      <button className="bg-[#730606]/80 hover:bg-[#8c0a0a]/90 transition rounded-xl px-4 py-2 text-white cursor-target">
        Join Us
      </button>
    </nav>
  );
}
