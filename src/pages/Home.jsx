import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  return (

    
    
    <div className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white px-6">

      {/* Glow effect background */}
      <div className="absolute w-[400px] h-[400px] bg-blue-500 rounded-full blur-[150px] opacity-20 top-10 left-10"></div>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-bold text-center z-10"
      >
        Sign Documents Digitally ⚡
      </motion.h1>

      <p className="text-gray-300 mt-4 text-center z-10">
        Fast • Secure • Digital Signature 
      </p>

      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mt-10 bg-white/10 backdrop-blur-lg border border-white/20 
        p-8 rounded-2xl flex gap-4 z-10"
      >

        <Link
          to="/register"
          className="px-6 py-3 bg-blue-500 rounded-xl hover:scale-105 transition"
        >
          Get Started
        </Link>

        <Link
          to="/login"
          className="px-6 py-3 bg-white/10 rounded-xl hover:bg-white/20 transition"
        >
          Login
        </Link>

      </motion.div>
</div>
   
  );
}


export default Home;