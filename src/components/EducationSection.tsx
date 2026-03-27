import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Trophy } from "lucide-react";

const education = [
  {
    title: "B.Tech – Computer Science & Engineering",
    institution: "Lovely Professional University, Punjab",
    period: "Aug 2023 – May 2027",
    detail: "CGPA: 8.41",
  },
  {
    title: "Intermediate (PCM)",
    institution: "Carmel English Medium School, Khordha, Odisha",
    period: "Apr 2021 – Mar 2023",
    detail: "Percentage: 90%",
  },
  {
    title: "Matriculation",
    institution: "St. Xavier High School, Jatani, Odisha",
    period: "Apr 2019 – Mar 2020",
    detail: "Percentage: 89%",
  },
];

const achievements = [
  "Solved 100+ DSA problems on LeetCode & GeeksforGeeks",
  "HackerRank badges in C++ and Java",
  "4th place in university-level hackathon",
];

const EducationSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
        >
          Education & <span className="gradient-text">Achievements</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Timeline */}
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
            {education.map((e, i) => (
              <motion.div
                key={e.title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative pl-12 mb-10 last:mb-0"
              >
                <div className="absolute left-0 top-1 w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
                  <GraduationCap className="text-primary-foreground" size={14} />
                </div>
                <h3 className="font-heading font-semibold mb-1">{e.title}</h3>
                <p className="text-muted-foreground text-sm">{e.institution}</p>
                <p className="text-xs text-muted-foreground mt-1">{e.period}</p>
                <span className="inline-block mt-2 text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {e.detail}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-xl p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Trophy className="text-primary-foreground" size={18} />
              </div>
              <h3 className="font-heading text-xl font-semibold">Achievements</h3>
            </div>
            <ul className="space-y-4">
              {achievements.map((a, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="mt-1.5 w-2 h-2 rounded-full gradient-bg flex-shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
