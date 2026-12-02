import { motion } from "motion/react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "./data";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="corner-frame relative overflow-hidden border border-primary/30 bg-card p-5 sm:p-8 md:p-12"
        >
          <div className="mb-3 font-mono text-[10px] uppercase text-primary sm:text-xs">
            root@shady:~# cd /contact
          </div>
          <h2 className="max-w-3xl font-mono text-2xl font-semibold leading-tight text-foreground sm:text-3xl md:text-4xl">
            Let&apos;s talk <span className="text-primary">security &amp; networks.</span>
          </h2>
          <p className="mt-5 max-w-xl text-muted-foreground">
            Open to network and security internships, hands-on labs, and CTF teams. I also welcome
            conversations about backend engineering and collaborative projects.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex max-w-full items-center gap-2 border border-primary bg-primary px-3 py-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/85 sm:px-4 sm:text-sm"
            >
              <Mail className="h-4 w-4" /> {profile.email}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="inline-flex max-w-full items-center gap-2 border border-hairline bg-background px-3 py-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:px-4 sm:text-sm"
            >
              <Phone className="h-4 w-4" /> {profile.phone}
            </a>
          </div>

          <ContactForm />

          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-3">
            {[
              { icon: Github, label: "GitHub", value: "@Sh-algammal", href: profile.github },
              { icon: Linkedin, label: "LinkedIn", value: "shady-algammal", href: profile.linkedin },
              {
                icon: BadgeIcon,
                label: "ORCID",
                value: "0009-0005-0192-2845",
                href: profile.orcid,
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-w-0 items-center gap-3 bg-card p-4 transition-colors hover:bg-primary/5 sm:p-5"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center border border-hairline bg-secondary/60 text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase text-muted-foreground">
                      {s.label}
                    </p>
                    <p className="truncate text-sm font-semibold">{s.value}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </a>
              );
            })}
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 font-mono text-[10px] text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Shady Algammal. Crafted with care.</p>
          <p>Tanta · Egypt — security minded, backend driven.</p>
        </footer>
      </div>
    </section>
  );
}

function BadgeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 9h1.5v6H8zM8 7.5h1.5V8H8zM12 9h2.4a2.4 2.4 0 0 1 0 4.8H12V9zm0 4.8V15" />
    </svg>
  );
}
