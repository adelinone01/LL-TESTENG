import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="font-mono-tech text-xs tracking-[0.3em] text-primary uppercase block mb-4">
            Start a Project
          </span>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Let's work
            <br />
            <span className="text-primary text-glow">together</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed mb-10">
Whether you're looking for full test automation, practical hands-on testing,
            or help preparing for assessments — we're here to support you.
          </p>

          <a
            href="mailto:contact@lltesteng.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-semibold text-sm tracking-wide uppercase rounded-sm hover:shadow-[0_0_40px_hsl(var(--glow)/0.3)] transition-all duration-300 group"
          >
            <Mail className="w-4 h-4" />
            Get in Touch
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
