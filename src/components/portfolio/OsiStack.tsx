import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const layers = [
  { number: "07", name: "Application", signal: "HTTP / API" },
  { number: "06", name: "Presentation", signal: "TLS / JSON" },
  { number: "05", name: "Session", signal: "AUTH STATE" },
  { number: "04", name: "Transport", signal: "TCP / UDP" },
  { number: "03", name: "Network", signal: "IP / ROUTING" },
  { number: "02", name: "Data Link", signal: "ETHERNET" },
  { number: "01", name: "Physical", signal: "SIGNAL" },
] as const;

export function OsiStack() {
  const reducedMotion = useReducedMotion();
  const [activeLayer, setActiveLayer] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveLayer((current) => (current + 1) % layers.length);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  return (
    <aside className="osi-panel corner-frame min-w-0 border border-hairline bg-card/90 p-3 sm:p-4" aria-label="OSI stack live scan">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-hairline pb-2">
        <div>
          <p className="font-mono text-[10px] uppercase text-primary">OSI stack</p>
          <p className="font-mono text-[9px] text-muted-foreground">// live scan</p>
        </div>
        <span className="flex h-2 w-2 shrink-0 animate-pulse bg-accent" aria-hidden="true" />
      </div>
      <ol className="space-y-1">
        {layers.map((layer, index) => (
          <li
            key={layer.number}
            aria-current={index === activeLayer ? "step" : undefined}
            className={`flex min-h-6 items-center justify-between gap-1 border-l-2 px-1.5 font-mono transition-colors ${
              index === activeLayer
                ? "border-primary bg-primary/10 text-primary"
                : "border-transparent text-muted-foreground"
            }`}
          >
            <span className="flex min-w-0 items-center gap-1.5 text-[9px] sm:text-[10px]">
              <span className="text-accent">{layer.number}</span>
              <span className="truncate">{layer.name}</span>
            </span>
            <span className="hidden shrink-0 text-[8px] text-muted-foreground sm:inline">{layer.signal}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 border-t border-hairline pt-2 font-mono text-[9px] text-muted-foreground">
        PACKET TRACE <span className="text-accent">// ACTIVE</span>
      </p>
    </aside>
  );
}