import { motion } from "framer-motion";
import heroImg from "../assets/hero-face.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center gap-12 px-8 pt-40 max-w-7xl mx-auto">
      <div className="flex-1 space-y-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="uppercase text-sm tracking-widest text-gray-400"
        >
          Design Portfolio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          HELLO!{" "}
          <span className="text-cyan-400 italic font-thin">I'M LYDIA </span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-6xl md:text-7xl font-extrabold"
        >
          FRONTEND
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-6xl md:text-7xl italic text-cyan-400 font-light"
        >
          DEVELOPER
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-gray-400 max-w-lg pt-6"
        >
          Beautiful design has the power to captivate audiences and drive
          business growth. Specializing in creating stunning designs that
          transform businesses worldwide.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="flex-1 flex justify-center"
      >
        <img
          src={heroImg}
          alt="face"
          className="w-[320px] md:w-[400px] transform rotate-[8deg] object-cover"
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
