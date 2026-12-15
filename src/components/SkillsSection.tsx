import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiTypescript, SiVite, SiTailwindcss, SiFramer,
  SiNodedotjs, SiExpress, SiMongodb, SiCplusplus, SiPython, SiGit, SiGithub, SiPostman, SiVercel,
} from "react-icons/si";
import { TbApi, TbDatabase, TbBrandVscode } from "react-icons/tb";
import AnimatedSection from "./AnimatedSection";

const skills = [
  { name: "HTML5", Icon: SiHtml5 },
  { name: "CSS3", Icon: SiCss },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "React.js", Icon: SiReact },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "Vite", Icon: SiVite },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Framer Motion", Icon: SiFramer },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "Express.js", Icon: SiExpress },
  { name: "REST APIs", Icon: TbApi },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "SQL", Icon: TbDatabase },
  { name: "C++", Icon: SiCplusplus },
  { name: "Python", Icon: SiPython },
  { name: "Git", Icon: SiGit },
  { name: "GitHub", Icon: SiGithub },
  { name: "VS Code", Icon: TbBrandVscode },
  { name: "Postman", Icon: SiPostman },
  { name: "Vercel", Icon: SiVercel },
];

const skillGroups = [
  {
    title: "Frontend Development",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "Express.js", "RESTful API Development", "API Integration"],
  },
  { title: "Database", items: ["MongoDB", "SQL"] },
  { title: "Programming Languages", items: ["JavaScript", "C++", "Python", "SQL"] },
  { title: "Tools & Platforms", items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"] },
  {
    title: "Core Competencies",
    items: [
      "Data Structures & Algorithms",
      "Problem Solving",
      "Responsive Web Design",
      "Full Stack Development",
      "API Integration",
      "Deployment",
    ],
  },
];

const SkillsSection = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 mb-10">
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-2 text-foreground">Technical <span className="text-primary">Skills</span></h2>
          <div className="w-16 h-1 bg-primary/50 rounded" />
        </AnimatedSection>
      </div>

      <AnimatedSection delay={0.15}>
        <div className="relative w-full overflow-hidden py-8">
          {/* Edge fade masks */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

          <div className="flex animate-marquee w-max items-center">
            {[...skills, ...skills].map((skill, i) => {
              const realIdx = i % skills.length;
              return (
                <div
                  key={i}
                  className="mx-8 md:mx-12 relative cursor-default flex flex-col items-center"
                  onMouseEnter={() => setHoveredIdx(realIdx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  <motion.div
                    className="transition-all duration-300"
                    whileHover={{ scale: 1.2 }}
                  >
                    <skill.Icon
                      className={`w-12 h-12 md:w-[60px] md:h-[60px] transition-all duration-300 ${
                        hoveredIdx === realIdx
                          ? "text-primary drop-shadow-[0_0_15px_hsl(217_100%_64%/0.5)]"
                          : "text-muted-foreground/60"
                      }`}
                    />
                  </motion.div>
                  {hoveredIdx === realIdx && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute -bottom-7 text-xs font-mono text-primary whitespace-nowrap bg-card border border-border/40 rounded-lg px-2 py-1"
                    >
                      {skill.name}
                    </motion.span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      <div className="container mx-auto px-6 mt-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skillGroups.map((g, i) => (
            <AnimatedSection key={g.title} delay={0.1 + i * 0.06}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="glass-card neon-border p-6 h-full group hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                  {g.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 hover:border-primary/60 hover:bg-primary/20 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
