import { motion } from "framer-motion";

const services = [
  {
    title: "Design",
    description: "Lorem ipsum dolor sit amet...",
    icon: "///",
  },
  {
    title: "Development",
    description: "Lorem ipsum dolor sit amet...",
    icon: "///",
  },
  {
    title: "Branding",
    description: "Lorem ipsum dolor sit amet...",
    icon: "+",
  },
  {
    title: "Marketing",
    description: "Lorem ipsum dolor sit amet...",
    icon: "#",
  },
];

const ServicesSection = () => {
  const left = services.slice(0, 2);
  const right = services.slice(2);

  return (
    <section className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-28">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* LEFT COLUMN — 2 big cards */}
          <div className="space-y-16">
            {left.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: i * 0.15 }}
                className="group relative bg-[#111111] p-10 md:p-12 text-gray-300
                           rounded-lg transition-transform duration-300 hover:-translate-y-3"
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-16 w-16 items-center justify-center bg-black/50 rounded-md">
                    <span className="text-cyan-400 text-2xl font-bold">
                      {s.icon}
                    </span>
                  </div>
                  <h3 className="uppercase tracking-widest text-xl font-bold text-white">
                    {s.title}
                  </h3>
                </div>

                <p className="text-lg leading-relaxed mt-6">{s.description}</p>

                <div className="mt-8 text-sm tracking-[0.25em] text-gray-300">
                  LEARN MORE
                </div>

                <div
                  className="absolute right-8 bottom-8 text-cyan-400/90 text-2xl tracking-widest
                                transition-transform duration-300 group-hover:translate-x-1"
                >
                  ///
                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT COLUMN — huge heading + 2 big cards */}
          <div className="space-y-16">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="space-y-4"
            >
              <p className="uppercase text-sm tracking-[0.35em] text-gray-400">
                Creative Solutions
              </p>
              <h2 className="text-[65px] md:text-[90px] font-extrabold leading-[1.05]">
                SERVICES
              </h2>
            </motion.div>

            {right.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  ease: "easeOut",
                  delay: 0.15 + i * 0.15,
                }}
                className="group relative bg-[#111111] p-10 md:p-12 text-gray-300
                           rounded-lg transition-transform duration-300 hover:-translate-y-3"
              >
                <div className="flex items-center gap-6">
                  <div className="flex h-16 w-16 items-center justify-center bg-black/50 rounded-md">
                    <span className="text-cyan-400 text-2xl font-bold">
                      {s.icon}
                    </span>
                  </div>
                  <h3 className="uppercase tracking-widest text-xl font-bold text-white">
                    {s.title}
                  </h3>
                </div>

                <p className="text-lg leading-relaxed mt-6">{s.description}</p>

                <div className="mt-8 text-sm tracking-[0.25em] text-gray-300">
                  LEARN MORE
                </div>

                <div
                  className="absolute right-8 bottom-8 text-cyan-400/90 text-2xl tracking-widest
                                transition-transform duration-300 group-hover:translate-x-1"
                >
                  ///
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
