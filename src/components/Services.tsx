import { motion } from "framer-motion";
import { Cpu, Shield, Layers } from "lucide-react";

const services = [
  {
    id: "SYS.4",
    title: "System Integration Testing",
    icon: Layers,
    description:
      "Rigorous verification that integrated system components work together as specified. We validate interfaces, data flows, and interaction sequences across complex automotive architectures.",
    capabilities: [
      "Integration test strategy & planning",
      "Interface verification",
      "Regression test management",
      "Traceability to system design",
    ],
  },
  {
    id: "SYS.5",
    title: "System Qualification Testing",
    icon: Shield,
    description:
      "End-to-end validation that the complete system meets stakeholder requirements and performs correctly in its intended operating environment.",
    capabilities: [
      "Qualification test specification",
      "Requirements-based testing",
      "Environmental & boundary testing",
      "Compliance evidence packages",
    ],
  },
  {
    id: "SWE.6",
    title: "Software Qualification Testing",
    icon: Cpu,
    description:
      "Comprehensive software-level testing ensuring that the implemented software satisfies its specified requirements and is ready for system integration.",
    capabilities: [
      "SW qualification test design",
      "Functional & non-functional testing",
      "Test automation frameworks",
      "Coverage analysis & reporting",
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-mono-tech tracking-[0.3em] text-primary uppercase block mb-4 text-5xl">
            Process Areas
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative bg-card border border-border rounded-sm p-8 hover:border-primary/40 hover:border-glow transition-all duration-500"
            >
              {/* Process ID badge */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <service.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-mono-tech text-xs tracking-[0.2em] text-primary font-semibold">
                  {service.id}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-4 text-foreground">
                {service.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="font-mono-tech text-xs text-muted-foreground flex items-start gap-2"
                  >
                    <span className="text-primary mt-0.5">›</span>
                    {cap}
                  </li>
                ))}
              </ul>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
