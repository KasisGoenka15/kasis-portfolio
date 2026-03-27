import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, GraduationCap, Lightbulb } from "lucide-react";

const highlights = [
  { icon: GraduationCap, title: "IT Engineering Student", desc: "B.Tech CSE at LPU, CGPA: 8.41" },
  { icon: Code2, title: "Full Stack Developer", desc: "MERN Stack & modern web technologies" },
  { icon: Lightbulb, title: "Problem Solver", desc: "100+ DSA problems on LeetCode & GFG" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            I'm a driven Computer Science & Engineering student at Lovely Professional University with a passion for building impactful web applications. I specialize in the MERN stack and love turning ideas into polished, functional products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass rounded-xl p-8 text-center hover:border-primary/30 transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                <h.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{h.title}</h3>
              <p className="text-muted-foreground text-sm">{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
