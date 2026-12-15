import { Github, X, Filter, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import AnimatedSection from "./AnimatedSection";
import FeatureAccordion from "./FeatureAccordion";

const GITHUB = "https://github.com/harshtrivedi4480-cyber";

const projects = [
  {
    title: "Live Weather Observatory",
    image: "/images/projects/live-weather-observatory.svg",
    imageAlt: "Weather dashboard showing temperature, sunrise and sunset arc and a five-day forecast",
    desc: "A modern real-time weather dashboard providing location-based weather updates, dynamic weather visuals, detailed weather metrics and interactive forecasts through a responsive interface.",
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Node.js", "Express.js", "OpenWeatherMap API"],
    github: `${GITHUB}/live-weather-observatory`,
    live: "https://live-weather-observatory-f1fopjru3.vercel.app/",
    features: [
      "Live weather by city search or one-tap geolocation",
      "Sunrise and sunset sky arc with dynamic sky backgrounds",
      "Detailed weather metrics, air quality and 5-day forecast",
      "Express backend that proxies the OpenWeatherMap API",
    ],
  },
  {
    title: "Udaipur Explorer",
    image: "/images/projects/udaipur-explorer.svg",
    imageAlt: "Illustration of the City Palace and Lake Pichola in Udaipur at sunset",
    desc: "A premium travel discovery platform showcasing Udaipur's attractions, lakes, palaces, local experiences and travel destinations through an interactive and responsive interface.",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Leaflet"],
    github: `${GITHUB}/udaipur-explorer`,
    live: "https://udaipur-explorer.vercel.app/",
    features: [
      "Guides for places, food, stays, experiences and hidden gems",
      "Interactive map built with React Leaflet",
      "Editorial stories, trip planner and saved places",
      "Mobile-first responsive layout with smooth page transitions",
    ],
  },
  {
    title: "CineVault — Movie Discovery",
    image: "/images/projects/cinevault-movie-discovery.svg",
    imageAlt: "Dark movie discovery interface with a featured banner and rows of fictional movie posters",
    desc: "A modern movie discovery platform designed to provide an engaging browsing experience for exploring movies, discovering content and viewing movie information through a visually rich interface.",
    tech: ["React", "JavaScript", "Bootstrap", "React Router", "TanStack Query", "Axios"],
    github: `${GITHUB}/cinevault-movie-discovery`,
    live: "https://cinevault-movie-discovery-zeta.vercel.app/",
    features: [
      "Paginated movie browsing with search by title and genre filter",
      "Detailed movie information pages",
      "Auto-sliding full-screen movie carousel",
      "Login, register, profile and add-movie pages",
    ],
  },
  {
    title: "Aroma Café",
    image: "/images/projects/aroma-cafe.svg",
    imageAlt: "Illustration of a coffee cup beside a café website layout in warm lighting",
    desc: "A modern café website concept designed to showcase a premium coffee experience through attractive visual presentation, elegant layouts and an engaging browsing experience.",
    tech: ["HTML5", "CSS3", "JavaScript", "EmailJS"],
    github: `${GITHUB}/aroma-cafe-website`,
    live: "https://aroma-cafe-website-sooty.vercel.app/",
    features: [
      "Coffee and food menu with offers and featured products",
      "Interactive carousel with scroll-reveal animations",
      "Contact form powered by EmailJS",
      "Responsive, mobile-friendly layout",
    ],
  },
  {
    title: "Udaipur Ride",
    image: "/images/projects/udaipur-ride.svg",
    imageAlt: "Taxi booking interface with vehicle selection over an Udaipur skyline at dusk",
    desc: "A modern taxi booking and travel platform developed for Udaipur, featuring vehicle categories, booking requests, customer management and dedicated administrative and staff interfaces.",
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
    github: `${GITHUB}/udaipur-ride-demo`,
    live: "https://udaipur-ride-demo.vercel.app/",
    features: [
      "Public booking request form with taxi categories",
      "Separate Admin and Staff dashboards with role-based access",
      "Staff registration with admin approval workflow",
      "Enquiry tracking and customer profiles on Supabase (Auth + PostgreSQL)",
    ],
  },
];

const ProjectsSection = () => {
  const [activeTech, setActiveTech] = useState<string | null>(null);

  const allTech = useMemo(
    () => Array.from(new Set(projects.flatMap((p) => p.tech))).sort(),
    []
  );

  const filtered = activeTech
    ? projects.filter((p) => p.tech.includes(activeTech))
    : projects;

  const toggleTech = (t: string) =>
    setActiveTech((cur) => (cur === t ? null : t));

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Heading */}
        <AnimatedSection>
          <h2 className="text-3xl font-bold mb-2 text-foreground">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-primary/50 rounded mb-6" />
        </AnimatedSection>

        {/* Mobile-friendly sticky filter bar */}
        <AnimatedSection delay={0.08}>
          <div
            role="toolbar"
            aria-label="Filter projects by technology"
            className="sticky top-16 z-30 -mx-6 px-6 py-3 mb-8 bg-background/80 backdrop-blur-md border-y border-primary/10 md:static md:mx-0 md:px-0 md:py-0 md:border-0 md:bg-transparent md:backdrop-blur-0"
          >
            <div className="flex items-center gap-2 md:flex-wrap">
              <span className="hidden md:inline text-xs font-mono uppercase tracking-wider text-muted-foreground mr-1">
                Filter by tech:
              </span>
              <span className="md:hidden inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-muted-foreground shrink-0">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                Filter:
              </span>

              {/* Horizontal scroll on mobile, wrap on desktop */}
              <div className="flex md:flex-wrap items-center gap-2 overflow-x-auto scrollbar-none -mx-1 px-1 snap-x snap-mandatory md:overflow-visible md:mx-0 md:px-0">
                {allTech.map((t) => {
                  const active = activeTech === t;
                  return (
                    <button
                      key={t}
                      onClick={() => toggleTech(t)}
                      aria-pressed={active}
                      className={`shrink-0 snap-start text-xs font-mono px-3 py-1.5 md:px-2.5 md:py-1 rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                        active
                          ? "bg-primary text-primary-foreground border-primary shadow-[0_0_15px_hsl(217_100%_64%/0.35)]"
                          : "bg-primary/10 text-primary border-primary/20 hover:border-primary/60"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
                {activeTech && (
                  <button
                    onClick={() => setActiveTech(null)}
                    aria-label="Clear technology filter"
                    className="shrink-0 snap-start text-xs font-mono px-3 py-1.5 md:px-2 md:py-1 rounded-full border border-border/40 text-muted-foreground hover:text-foreground hover:border-foreground/40 transition-all duration-300 flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    <X className="w-3 h-3" aria-hidden="true" /> Clear
                  </button>
                )}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => {
              return (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  exit={{ opacity: 0, scale: 0.95, y: 24 }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 26,
                    delay: i * 0.06,
                  }}
                  whileHover={{ y: -8 }}
                  className="glass-card p-6 flex flex-col gap-4 h-full group hover:border-primary/30"
                >
                  <div className="relative overflow-hidden rounded-xl border border-border/30 aspect-[16/10] bg-secondary/40">
                    <img
                      src={p.image}
                      alt={p.imageAlt}
                      width={800}
                      height={500}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_hsl(217_100%_64%/0.15)] transition-all duration-300">
                    <span className="font-mono text-primary font-bold text-sm">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {p.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => {
                      const active = activeTech === t;
                      return (
                        <button
                          key={t}
                          onClick={() => toggleTech(t)}
                          aria-pressed={active}
                          className={`text-xs font-mono px-2.5 py-1 rounded-full border transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                            active
                              ? "bg-primary text-primary-foreground border-primary"
                              : "bg-primary/10 text-primary border-primary/10 hover:border-primary/50 hover:bg-primary/20"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <FeatureAccordion
                    id={`proj-${p.title}`}
                    items={p.features.map((f) => ({ title: f, content: null }))}
                    variant="inline"
                  />

                  <div className="flex items-center gap-2 mt-auto pt-1">
                    {p.live && (
                      <Button
                        asChild
                        size="sm"
                        className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        <a href={p.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-1" aria-hidden="true" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="text-primary hover:bg-primary/10"
                    >
                      <a href={p.github} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-1" aria-hidden="true" />
                        GitHub
                      </a>
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground mt-10 text-sm">
            No projects match "{activeTech}".
          </p>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
