import { Link } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="flex justify-between items-center px-6 py-4 backdrop-blur-md bg-white/10 border-b border-white/20 text-white">

      <h1 className="text-2xl font-bold tracking-wide">
        SignDoc
      </h1>

      <div className="flex items-center gap-6">

        <Link className="hover:text-blue-400" to="/">Home</Link>
        <Link className="hover:text-blue-400" to="/login">Login</Link>
        <Link className="hover:text-blue-400" to="/register">Register</Link>

        {/* Theme Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;