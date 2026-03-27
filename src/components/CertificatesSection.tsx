import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { Award, X, ZoomIn } from "lucide-react";
import certMern from "@/assets/mern.png";
import certCoursera from "@/assets/eng.png";
import certcpp from "@/assets/cpp.png";
import certFreecodecamp from "@/assets/free.png";
import certjava from "@/assets/java.png"
import certDsa from "@/assets/dsa.png"
import certImgage from "@/assets/process.png";

const certificates = [
  { title: "MERN Full Stack Development", org: "Gokboru Tech Pvt Ltd.", date: "Jun–Jul 2025", image: certMern },
  { title: "Introduction to Image Processing", org: "Coursera", date: "Aug 2025", image: certImgage },
  { title: "Data Structures & Algorithms", org: "Lovely Professional University", date: "Dec 2024", image: certDsa },
  { title: "Upper Intermediate English", org: "saylor.org", date: "Oct 2023", image: certCoursera },
  { title: "Responsive Web Design", org: "freeCodeCamp", date: "Oct 2023", image: certFreecodecamp },
  { title: "C++", org: "Lovely Professional University", date: "Oct 2023", image: certcpp },
  { title: "Java", org: "Lovely Professional University", date: "Oct 2023", image: certjava },

];

const CertificatesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<typeof certificates[0] | null>(null);

  return (
    <>
      <section id="certificates" className="section-padding">
        <div className="container mx-auto" ref={ref}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-bold text-center mb-16"
          >
            <span className="gradient-text">Certificates</span>
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certificates.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-xl overflow-hidden hover:border-primary/30 transition-all group hover:-translate-y-1 duration-300 cursor-pointer"
                onClick={() => setSelected(c)}
              >
                {/* Certificate Image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    width={800}
                    height={576}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-card/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
                      <ZoomIn className="text-primary-foreground" size={18} />
                    </div>
                  </div>
                </div>

                <div className="p-4 text-center">
                  <h3 className="font-heading font-semibold text-sm mb-1">{c.title}</h3>
                  <p className="text-muted-foreground text-xs mb-1">{c.org}</p>
                  <p className="text-muted-foreground text-xs">{c.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-3xl w-full glass rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-secondary flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
              <img
                src={selected.image}
                alt={selected.title}
                className="w-full"
              />
              <div className="p-6 text-center">
                <h3 className="font-heading text-lg font-semibold mb-1">{selected.title}</h3>
                <p className="text-muted-foreground text-sm">{selected.org} · {selected.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default CertificatesSection;
