import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Github } from "lucide-react";
import projectFinflow from "@/assets/Finflow.png";
import projectBlogify from "@/assets/Blogify.png";
import projectTravel from "@/assets/travel.png";

const techIcons: Record<string, string> = {
  "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Firebase": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "Express.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  "MongoDB": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "HTML": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  "CSS": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
};

const projects = [
  {
    title: "FinFlow",
    description: "A personal finance tracking web app to help users monitor expenses and manage financial records with an organized dashboard.",
    tech: ["React.js", "Firebase"],
    github: "https://github.com/KasisGoenka15/FinFlow",
    date: "Feb 2026",
    image: projectFinflow,
  },
  {
    title: "Blogify",
    description: "A full-stack blogging platform enabling users to create, edit, publish, and manage blogs with JWT-based authentication.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/KasisGoenka15/blogify",
    date: "Jul 2025",
    image: projectBlogify,
  },
  {
    title: "Travel & Tourism Website",
    description: "A dynamic travel website showcasing destinations, tour packages, and booking-style information with responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/kasis1508",
    date: "Mar 2024",
    image: projectTravel,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
        >
          My <span className="gradient-text">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass rounded-xl overflow-hidden hover:border-primary/30 transition-all group hover:-translate-y-1 duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-card/20 to-transparent" />
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-heading text-xl font-semibold group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    <span className="text-xs text-muted-foreground">{p.date}</span>
                  </div>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                    aria-label={`${p.title} GitHub`}
                  >
                    <Github size={16} />
                  </a>
                </div>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground font-medium"
                    >
                      {techIcons[t] && (
                        <img src={techIcons[t]} alt={t} width={14} height={14} loading="lazy" className="w-3.5 h-3.5" />
                      )}
                      {t}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
