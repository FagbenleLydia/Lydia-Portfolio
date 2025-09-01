// import React from "react";
// import { motion } from "framer-motion";
// import heroImg from "../assets/hero-face.jpg"; // Use your actual image path

// const Homepage = () => {
//   return (
//     <section className="min-h-screen bg-black text-white pt-32 pb-20 overflow-hidden">
//       <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-6 gap-12">
//         {/* Text */}
//         <div className="flex-1 space-y-4">
//           <p className="uppercase text-sm tracking-widest text-gray-400">
//             Design Portfolio
//           </p>

//           <motion.h1
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-5xl md:text-7xl font-extrabold leading-tight"
//           >
//             HELLO! <span className="text-cyan-400 italic font-thin">I'M A</span>{" "}
//             <br />
//             WEB DESIGNER
//           </motion.h1>

//           <motion.h2
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//             className="text-6xl md:text-7xl italic text-cyan-400 font-light"
//           >
//             DEVELOPER
//           </motion.h2>

//           <p className="text-gray-400 max-w-lg pt-6">
//             Beautiful design has the power to captivate audiences and drive
//             business growth. Specializing in creating stunning designs that
//             transform businesses worldwide.
//           </p>
//         </div>

//         {/* Image */}
//         <motion.div
//           initial={{ opacity: 0, x: 80 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.3, duration: 0.6 }}
//           className="flex-1 flex justify-center"
//         >
//           <img
//             src={heroImg}
//             alt="face"
//             className="w-[320px] md:w-[400px] transform rotate-[8deg] object-cover"
//           />
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default Homepage;

import HeroSection from "../components/HeroSection";
import WhoIAmSection from "../components/WhoIAmSection";
import ServicesSection from "../components/ServicesSection";
import ProjectsSection from "../components/ProjectsSection";
import DiscussIdeasSection from "../components/DiscussIdeasSection";

const Homepage = () => {
  return (
    <div className="bg-black text-white">
      <HeroSection />
      <WhoIAmSection />
      <ServicesSection />
      <ProjectsSection />
      <DiscussIdeasSection />
    </div>
  );
};

export default Homepage;
