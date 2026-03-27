import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import profileImg from "@/assets/profile.jpeg";
import cv from "@/assets/cv-kasis.pdf";

const roles = [
  "Full Stack Developer",
  "IT Engineering Student",
  "Problem Solver",
  "MERN Stack Developer",
];

const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <p className="text-muted-foreground text-sm md:text-base mb-3 font-medium tracking-wider uppercase">
              Welcome to my portfolio
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold mb-4 leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text">Kasis Goenka</span>
            </h1>
            <div className="h-8 md:h-10 mb-6">
              <span className="text-lg md:text-2xl text-muted-foreground font-medium">
                {text}
              </span>
              <span className="typing-cursor" />
            </div>
            <p className="text-muted-foreground max-w-md mx-auto lg:mx-0 mb-8 leading-relaxed">
              Passionate IT Engineering student and Full Stack Developer building modern, scalable web applications with the MERN stack.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="gradient-bg text-primary-foreground px-7 py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
              >
                View Projects <ArrowDown size={16} />
              </button>
              <a
                href={cv}
                className="border border-border text-foreground px-7 py-3 rounded-lg font-medium hover:bg-secondary transition-colors flex items-center gap-2"
              >
                Download Resume <Download size={16} />
              </a>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full gradient-bg opacity-20 blur-2xl animate-pulse-glow" />
              <div className="relative w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-border glow">
                <img
                  src={profileImg}
                  alt="Kasis Goenka"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
