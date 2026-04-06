import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      <div className="absolute inset-0 gradient-radial-accent pointer-events-none" />
      
      <motion.div
        className="absolute left-0 right-0 h-px bg-primary/30"
        initial={{ top: "0%" }}
        animate={{ top: "100%" }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="font-mono-tech text-sm tracking-[0.3em] text-primary uppercase">
            Automotive Testing Excellence
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-8"
        >
          <span className="text-primary text-glow">TESTENG</span>
          <span className="sr-only"> — Automotive Software & System Testing</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-mono-tech text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-12"
        >
          B2B partner for automotive software and system testing.
          Experts in SYS.4, SYS.5 and SWE.6 testing processes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#services"
            className="px-8 py-3 bg-primary text-primary-foreground font-semibold text-sm tracking-wide uppercase rounded-sm hover:shadow-[0_0_30px_hsl(var(--glow)/0.3)] transition-all duration-300"
          >
            Our Expertise
          </a>
          <a
            href="#team"
            className="px-8 py-3 border border-border text-foreground font-semibold text-sm tracking-wide uppercase rounded-sm hover:border-primary/50 transition-all duration-300"
          >
            Meet the Team
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </motion.div>
    </section>
  );
};

export default Hero;
