import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full fixed top-0 left-0 bg-black text-white z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
        {/* Logo */}
        <div className="text-2xl font-bold tracking-wider">
          PORTO<span className="text-cyan-400">///</span>O
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-10 text-sm tracking-widest font-light">
          {["HOME", "ABOUT", "SERVICES", "PROJECTS", "CONTACT"].map(
            (label, index) => (
              <li key={index}>
                <Link
                  to={`/${label === "HOME" ? "" : label.toLowerCase()}`}
                  className="transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:text-cyan-400 inline-block"
                >
                  {label}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>
    </motion.nav>
  );
};

export default Navbar;
