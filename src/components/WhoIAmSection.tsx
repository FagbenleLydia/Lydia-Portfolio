import { motion } from "framer-motion";

const WhoIAmSection = () => {
  const lines = [
    "I aspire to be a driving force",
    "behind a future where design is a",
    "powerful catalyst for positive",
    "change.",
  ];

  return (
    <section className="bg-black text-white px-6 py-28 md:py-36">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-16 md:gap-28">
        {/* Left block */}
        <motion.div
          initial={{ opacity: 0, x: -90 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1"
        >
          <p className="text-xs md:text-sm text-gray-400 tracking-[.22em] uppercase mb-5">
            Who I Am
          </p>
          <h2 className="font-extrabold tracking-tight leading-[1.02] text-[60px] md:text-[100px]">
            SENIOR <br /> DESIGNER
          </h2>
        </motion.div>

        {/* Right block (line-by-line reveal) */}
        <div className="flex-1 md:max-w-[560px] text-white font-semibold text-[22px] md:text-[32px] leading-[1.25]">
          {lines.map((text, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: 90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
                delay: 0.2 + i * 0.18,
              }}
              className="m-0"
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIAmSection;
