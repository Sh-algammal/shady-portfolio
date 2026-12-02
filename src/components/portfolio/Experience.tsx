import { motion } from "motion/react";
import { Section } from "./Section";
import { timeline } from "./data";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Training & Experience"
      title="Learning by building, with security in focus."
      description="No fabricated job titles — just an honest record of study, shipped projects, and formal training."
    >
      <ol className="relative ml-2 space-y-8 border-l border-hairline pl-7 sm:ml-3 sm:space-y-10 sm:pl-8 md:ml-6">
        {timeline.map((t, i) => (
          <motion.li
            key={t.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="relative"
          >
            <span
              className={`absolute -left-[37px] top-1 grid h-4 w-4 place-items-center border md:-left-[43px] ${
                t.current
                  ? "border-primary bg-primary/20"
                  : "border-hairline bg-card"
              }`}
            >
              <span
                  className={`h-1.5 w-1.5 ${
                  t.current ? "bg-primary" : "bg-muted-foreground"
                }`}
              />
            </span>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
              {t.period}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold md:text-xl">
              {t.title}
            </h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{t.org}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.body}
            </p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
