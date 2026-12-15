import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Code2,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import TypingText from "@/components/TypingText";

const socialLinks = [
  {
    label: "GitHub",
    detail: "Explore my code",
    href: "https://github.com/harshtrivedi4480-cyber",
    icon: Github,
  },
  {
    label: "LinkedIn",
    detail: "Let's connect",
    href: "https://www.linkedin.com/in/harsh-trivedi-6b972539/",
    icon: Linkedin,
  },
  {
    label: "Email",
    detail: "Start a conversation",
    href: "mailto:harshtrivedi4480@gmail.com",
    icon: Mail,
  },
];

const expertise = ["React", "TypeScript", "Node.js", "UI Engineering"];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const HeroSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero-gradient relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden pt-20 pb-3 md:pt-16 md:pb-2"
    >
      {/* Ambient cyber atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-16 h-80 w-80 rounded-full bg-primary/15 blur-[110px]" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-400/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.13] [background-image:linear-gradient(rgba(120,170,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(120,170,255,0.16)_1px,transparent_1px)] [background-size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[min(78vw,760px)] w-[min(78vw,760px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="container relative mx-auto px-6">
        <div className="grid items-center gap-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-3">
          {/* Intro */}
          <motion.div
            className="relative z-10 mx-auto w-full max-w-2xl text-center lg:mx-0 lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.08] px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-primary shadow-[0_0_28px_hsl(217_100%_64%/0.10)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                OPEN TO OPPORTUNITIES
                <Sparkles className="ml-1 h-3.5 w-3.5" />
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-4">
              <p className="mb-3 font-mono text-xs uppercase tracking-[0.32em] text-muted-foreground">
                Hello, I'm
              </p>
              <h1 className="text-5xl font-black leading-[0.98] tracking-[-0.055em] text-foreground sm:text-6xl md:text-7xl xl:text-[5.5rem]">
                HARSH
                <span className="mt-1 block bg-gradient-to-r from-primary via-cyan-300 to-primary bg-clip-text text-transparent">
                  TRIVEDI<span className="text-primary">.</span>
                </span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="mt-6 min-h-[3.5rem]">
              <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-lg font-semibold text-foreground sm:text-xl lg:justify-start">
                <Code2 className="h-5 w-5 text-primary" />
                <span className="text-primary">
                  <TypingText
                    text="Software Developer & Full Stack Web Developer"
                    speed={38}
                    delay={500}
                  />
                </span>
              </div>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:mx-0"
            >
              Computer Science student and passionate developer building
              responsive, scalable, and user-friendly digital experiences. I
              turn ideas into practical products with clean code, thoughtful
              interfaces, and modern web technologies.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-3 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start"
            >
              {expertise.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border/70 bg-card/50 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-3 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
            >
              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Button
                  size="lg"
                  className="group h-12 rounded-full bg-primary px-7 text-primary-foreground shadow-[0_0_28px_hsl(217_100%_64%/0.24)] transition-shadow hover:shadow-[0_0_38px_hsl(217_100%_64%/0.4)]"
                  onClick={() =>
                    document.getElementById("projects")?.scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                >
                  Explore Projects
                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </motion.div>

              <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-primary/30 bg-background/30 px-7 text-foreground backdrop-blur-md hover:border-primary/60 hover:bg-primary/10 hover:text-primary"
                  asChild
                >
                  <a href="/resume/Harsh-Trivedi-Resume.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-3 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              {socialLinks.map(({ label, detail, href, icon: Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label === "Email" ? undefined : "_blank"}
                  rel={label === "Email" ? undefined : "noopener noreferrer"}
                  aria-label={`${label}: ${detail}`}
                  whileHover={{ y: -4, scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="group flex items-center gap-2 rounded-2xl border border-border/70 bg-card/45 px-3.5 py-2.5 text-left backdrop-blur-md transition-colors hover:border-primary/40 hover:bg-primary/[0.07]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold text-foreground">{label}</span>
                    <span className="block text-[10px] text-muted-foreground">{detail}</span>
                  </span>
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-4 hidden items-center justify-center gap-2 text-xs text-muted-foreground lg:justify-start"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              Udaipur, Rajasthan, India
              <span className="mx-1 h-1 w-1 rounded-full bg-primary/60" />
              <span className="font-mono">B.Tech CSE</span>
            </motion.div>
          </motion.div>

          {/* Profile visual */}
          <motion.div
            className="relative mx-auto flex w-full max-w-[580px] items-center justify-center"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-square w-full max-w-[540px]">
              {/* Rotating rings */}
              <motion.div
                aria-hidden="true"
                className="absolute inset-[5%] rounded-full border border-dashed border-primary/25"
                animate={reduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-[12%] rounded-full border border-cyan-300/15"
                animate={reduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-[19%] rounded-full bg-primary/15 blur-[65px]" />

              {/* Orbit markers */}
              <motion.span
                aria-hidden="true"
                className="absolute left-[15%] top-[24%] h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(103,232,249,0.9)]"
                animate={reduceMotion ? undefined : { y: [0, -13, 0], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute right-[13%] top-[35%] h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_20px_hsl(217_100%_64%/0.9)]"
                animate={reduceMotion ? undefined : { y: [0, 15, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
              <motion.span
                aria-hidden="true"
                className="absolute bottom-[19%] left-[25%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.9)]"
                animate={reduceMotion ? undefined : { scale: [1, 1.7, 1] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Photo frame */}
              <motion.div
                className="absolute inset-[15%] overflow-hidden rounded-full border border-primary/50 bg-card shadow-[0_0_0_10px_hsl(217_100%_64%/0.04),0_0_70px_hsl(217_100%_64%/0.25)]"
                animate={reduceMotion ? undefined : { y: [0, -12, 0], scale: [1, 1.025, 1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="absolute inset-0 z-10 rounded-full ring-1 ring-inset ring-white/15" />
                <img
                  src="/images/harsh-profile.webp"
                  alt="Portrait of Harsh Trivedi"
                  className="h-full w-full object-cover object-top"
                  fetchPriority="high"
                />
                <div className="absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-background/35 to-transparent" />
              </motion.div>

              {/* Floating info panels */}
              <motion.div
                className="absolute left-0 top-[20%] rounded-2xl border border-primary/25 bg-card/75 px-3.5 py-3 shadow-xl backdrop-blur-xl sm:left-1"
                animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block text-[10px] text-muted-foreground">Building with</span>
                    <span className="block text-xs font-bold text-foreground">Modern Tech</span>
                  </span>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-[17%] right-0 rounded-2xl border border-cyan-300/20 bg-card/80 px-3.5 py-3 shadow-xl backdrop-blur-xl sm:right-0"
                animate={reduceMotion ? undefined : { y: [0, 9, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              >
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-semibold text-foreground">Always Learning</span>
                </div>
                <p className="mt-1 pl-4 text-[10px] text-muted-foreground">Creating. Improving. Growing.</p>
              </motion.div>

              <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.35em] text-primary/60">
                {"<"} BUILD • CREATE • INNOVATE {"/>"}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="mt-8 hidden items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-[0.3em] text-muted-foreground/70 md:flex"
          animate={reduceMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5 text-primary" />
          Scroll to explore
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
