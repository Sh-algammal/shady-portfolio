import { motion } from "motion/react";
import { Section } from "./Section";
import { skillGroups } from "./data";
import { Braces, Code2, Database, Network, Sparkles, Wrench } from "lucide-react";

const icons = [Network, Wrench, Code2, Database, Braces, Sparkles];

export function Skills() {
  return (
    <Section
      id="expertise"
      eyebrow="Network & Security Surface"
      title="Network & security first, backend to build it."
      description="A focused toolkit across security foundations, networking, backend systems, databases, programming, and AI integrations."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[i % icons.length];
          return (
            <motion.div
              key={g.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative border border-hairline bg-card p-5 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center border border-primary/40 bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-base font-semibold">{g.label}</h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((it) => (
                  <li
                    key={it}
                    className="rounded-md border border-hairline bg-secondary/40 px-2 py-1 text-xs text-foreground/80"
                  >
                    {it}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
