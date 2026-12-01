import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import portrait from "@/assets/portrait.jpg";
import { profile } from "./data";
import { OsiStack } from "./OsiStack";

const bootMessages = [
  "[ OK ] loading profile",
  "[ OK ] mounting skills ... networking, security, backend",
  "[ OK ] checking firewall ... all ports closed",
  "[ .. ] awaiting connection ... say hello below",
];

const line = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const reduceMotion = useReducedMotion();
  const [visibleBootLines, setVisibleBootLines] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setVisibleBootLines(bootMessages.length);
      return;
    }
    const timers = bootMessages.map((_, index) =>
      window.setTimeout(() => setVisibleBootLines(index + 1), 260 + index * 260),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [reduceMotion]);

  return (
    <section id="top" className="relative scroll-mt-24 overflow-hidden pb-12 pt-28 sm:pt-32 md:pb-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-9 px-4 sm:px-5 md:grid-cols-12 md:gap-8">
        <div className="min-w-0 md:col-span-7">
          <motion.div
            variants={line}
            custom={0}
            initial="hidden"
            animate="show"
            className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[10px] uppercase text-primary"
          >
            <span className="h-1.5 w-1.5 animate-pulse bg-accent" />
            SYSTEM ONLINE // OPEN TO NETWORK &amp; SECURITY ROLES
          </motion.div>

          <div className="terminal-frame mt-4 max-w-xl border border-hairline bg-card/80 px-3 py-2.5 font-mono text-[10px] leading-relaxed text-primary/90 sm:text-xs">
            {bootMessages.map((message, index) => (
              <p key={message} className={index < visibleBootLines ? "boot-line is-visible" : "boot-line"}>
                {message}
              </p>
            ))}
          </div>

          <h1 className="mt-5 font-mono text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl lg:text-6xl">
            <motion.span variants={line} custom={1} initial="hidden" animate="show" className="block glitch-heading">
              NETWORK.
            </motion.span>
            <motion.span variants={line} custom={2} initial="hidden" animate="show" className="block text-primary">
              DEFEND.
            </motion.span>
            <motion.span variants={line} custom={3} initial="hidden" animate="show" className="block text-accent">
              BUILD.
            </motion.span>
          </h1>

          <motion.p
            variants={line}
            custom={4}
            initial="hidden"
            animate="show"
            className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
          >
            I'm <span className="text-foreground">Shady</span>, a Computer Science student at
            Tanta University focused on networking, cybersecurity, and backend engineering. I build
            reliable Laravel/PHP APIs and systems, and I'm developing toward red teaming.
          </motion.p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[10px] text-muted-foreground">
            <span className="text-accent">$ whoami &gt; backend dev + future red teamer<span className="terminal-cursor">_</span></span>
          </div>

          <motion.div
            variants={line}
            custom={5}
            initial="hidden"
            animate="show"
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 font-mono text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/85"
            >
              Explore my work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 border border-hairline bg-card px-4 py-2.5 font-mono text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="h-4 w-4" /> CV
            </a>
            <div className="flex items-center gap-1">
              {[
                { icon: Github, href: profile.github, label: "GitHub" },
                { icon: Linkedin, href: profile.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={social.label}
                  className="grid h-9 w-9 place-items-center border border-hairline text-muted-foreground transition-colors hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" /> {profile.location}
            </span>
            <span>B.Sc. CS · 2023 – 2027</span>
            <span>GPA 3.1 / 4.0</span>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, clipPath: "inset(8% 8% 8% 8%)", scale: 0.98 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 md:col-span-5"
        >
          <div className="grid grid-cols-[0.95fr_1.05fr] items-center gap-2.5 sm:gap-3">
            <div className="corner-frame relative aspect-[4/5] min-w-0 overflow-hidden border border-primary/50 bg-card">
              <img
                src={portrait}
                alt={`${profile.fullName} — Computer Science student focused on networks and cybersecurity`}
                className="h-full w-full object-cover grayscale contrast-110"
                loading="eager"
              />
              <div className="portrait-tint pointer-events-none absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 border-t border-primary/50 bg-background/90 p-2 font-mono text-[9px] sm:p-2.5 sm:text-[10px]">
                <p className="font-semibold text-primary">{profile.name}</p>
                <p className="mt-0.5 text-muted-foreground">CS STUDENT // TANTA-EG</p>
                <div className="mt-1 flex items-center gap-1 text-accent">
                  <span className="h-1 w-1 animate-pulse bg-accent" /> OPEN TO WORK
                </div>
              </div>
            </div>
            <OsiStack />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-muted-foreground transition-colors hover:text-primary md:flex"
      >
        <span className="font-mono text-[9px] uppercase">Scroll to /about</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.span>
      </motion.a>
    </section>
  );
}
