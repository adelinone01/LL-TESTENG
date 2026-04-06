import { motion } from "framer-motion";
import { Shield, Cpu, Wrench, BarChart3, Zap } from "lucide-react";

const TEAM_DESCRIPTION = "A team of seasoned automotive testing engineers with decades of combined experience across the full V-model lifecycle, from requirements analysis through system qualification. We bring hands-on expertise from major OEM and Tier-1 programs.";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "6+", label: "OEM & Tier-1 Engagements" },
  { value: "3", label: "Core Process Areas" },
];

const automationDetails = [
  {
    process: "SYS.5",
    title: "System Qualification Testing",
    tools: "vTESTstudio",
    description:
      "Designed and executed automated test cases in vTESTstudio for full system qualification, ensuring end-to-end requirements coverage and generating compliance evidence packages.",
  },
  {
    process: "SWE.6",
    title: "Software Qualification Testing",
    tools: "vTESTstudio + winIDEA",
    description:
      "Software-level automated testing combining vTESTstudio test execution with winIDEA debugger integration for deep code-level validation, coverage analysis, and flashing workflows.",
  },
  {
    process: "SYS.4",
    title: "System Integration Testing",
    tools: "vTESTstudio + Saleae",
    description:
      "Automated integration test cases in vTESTstudio, paired with Saleae logic analyzers, for real-time signal capture, protocol decoding, and timing verification across ECU interfaces.",
  },
];

const expertiseAreas = [
  {
    icon: Cpu,
    title: "ECU Testing & Validation",
    description:
      "Deep expertise in Gateway ECUs, Inverter/DC-DC, ADAS, and steering systems. End-to-end HW–SW integration testing across safety-critical automotive platforms.",
  },
  {
    icon: Shield,
    title: "Safety & Security Testing",
    description:
      "Proven track record in ISO 26262 functional safety testing, diagnostic (UDS/OBD), and XCP calibration validation, ensuring compliance with the highest automotive safety standards.",
  },
  {
    icon: Wrench,
    title: "Test Automation & Tooling",
    description:
      "Developed advanced automation solutions in Python, C# and CAPL using industry-standard tools such as CANoe, vTESTstudio, dSPACE, winIDEA, Saleae, and DOORS. Designed to deliver scalable test frameworks with seamless CI integration.",
  },
  {
    icon: BarChart3,
    title: "Protocols & Communication",
    description:
      "Comprehensive coverage of automotive communication protocols, including CAN, CAN FD, LIN, Ethernet, XCP, SPI, I2C, and Manchester encoding, from specification analysis to protocol conformance testing.",
  },
];

const Team = () => {
  return (
    <section id="team" className="relative py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-mono-tech tracking-[0.3em] text-primary uppercase block mb-4 text-5xl">
            Who We Are
          </h2>
          <p className="text-foreground/90 mt-6 max-w-2xl leading-[1.8] text-xl font-normal tracking-wide border-l-2 border-primary/50 pl-6">
            {TEAM_DESCRIPTION}
          </p>
        </motion.div>



        {/* Test Automation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-5 h-5 text-primary" />
            <h3 className="text-2xl font-bold text-foreground">
              Automated Testing by Process Area
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {automationDetails.map((item, i) => (
              <motion.div
                key={item.process}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-card border border-border rounded-sm p-8 hover:border-primary/30 transition-all duration-300"
              >
                <span className="font-mono-tech text-xs tracking-[0.2em] text-primary font-semibold">
                  {item.process}
                </span>
                <h4 className="text-lg font-bold text-foreground mt-2 mb-1">
                  {item.title}
                </h4>
                <span className="font-mono-tech text-[11px] text-primary/70 block mb-4">
                  {item.tools}
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {expertiseAreas.map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="bg-card border border-border rounded-sm p-8 hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-sm bg-primary/10 flex items-center justify-center">
                  <area.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {area.title}
                </h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
