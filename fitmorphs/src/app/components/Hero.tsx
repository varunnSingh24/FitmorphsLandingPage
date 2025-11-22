"use client";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Hero() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-[480px] rounded-lg overflow-hidden"
    >
      {/* background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.12), rgba(0,0,0,0.4)),
            url('/hero-bg.jpg')`,
        }}
      />

      {/* floating shapes (parallax via Framer Motion) */}
      <motion.div
        initial={{ y: -10 }}
        animate={inView ? { y: 10 } : { y: -10 }}
        transition={{ duration: 6, yoyo: Infinity, ease: "easeInOut" }}
        className="absolute left-8 top-10 w-28 h-28 rounded-full bg-gradient-to-br from-fitGreen to-fitTeal opacity-70 blur-[6px] pointer-events-none"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-white">
        <motion.h1
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={variants}
          className="text-4xl md:text-5xl font-extrabold leading-tight"
        >
          Reverse Diabetes. Reclaim Your Health.
        </motion.h1>
        <motion.p
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={variants}
          className="mt-4 text-base md:text-lg"
        >
          Personalized nutrition and fitness plans designed by experts to help
          you reverse diabetes naturally.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="mt-6 flex gap-3"
        >
          <button className="bg-fitGreen text-white rounded-lg px-5 py-3 font-bold">
            Start Your Free Health Assessment
          </button>
          <button className="bg-white text-fitText rounded-lg px-5 py-3 font-bold">
            Learn How It Works
          </button>
        </motion.div>
      </div>
    </section>
  );
}
