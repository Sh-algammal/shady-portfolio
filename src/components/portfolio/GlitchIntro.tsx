import { useEffect, useState } from "react";

const NAME = "SHADY ALGAMMAL";
const GLYPHS = "01ABCDEF#$%&@";
const SESSION_KEY = "shady-ops-intro-seen";

export function GlitchIntro() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [lockedCount, setLockedCount] = useState(0);
  const [scrambled, setScrambled] = useState(NAME);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") return;
    } catch {
      // The intro can still run when browser storage is unavailable.
    }

    setVisible(true);
    const startedAt = performance.now();
    const scrambleTimer = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;
      setLockedCount(Math.min(NAME.length, Math.floor((elapsed / 1500) * NAME.length)));
      setScrambled(
        NAME.split("")
          .map((character) =>
            character === " " ? character : GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0",
          )
          .join(""),
      );
      if (elapsed >= 1500) window.clearInterval(scrambleTimer);
    }, 75);

    const dismiss = () => {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // The intro remains skippable even when browser storage is unavailable.
      }
      setFading(true);
      window.setTimeout(() => setVisible(false), 400);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const dismissalTimer = window.setTimeout(dismiss, 2500);

    return () => {
      window.clearInterval(scrambleTimer);
      window.clearTimeout(dismissalTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!visible) return null;

  const displayName = NAME.split("")
    .map((character, index) => (index < lockedCount || character === " " ? character : scrambled[index] ?? character))
    .join("");

  return (
    <div
      className={`glitch-intro ${fading ? "is-fading" : ""}`}
      role="button"
      tabIndex={0}
      aria-label="Skip introduction"
      onClick={() => {
        try {
          window.sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // Keep the tap-to-skip behavior available without storage.
        }
        setFading(true);
        window.setTimeout(() => setVisible(false), 400);
      }}
    >
      <div className="glitch-intro__content">
        <p className="font-mono text-xs uppercase text-primary">NODE // TANTA-EG</p>
        <h2 className="glitch-intro__name" aria-label={NAME}>
          {displayName}
        </h2>
        <p className="mt-3 font-mono text-sm text-accent">Networking · Cybersecurity · Backend</p>
        <div className="mt-8 space-y-2 text-left font-mono text-xs text-primary/80 sm:text-sm">
          <p>&gt; establishing secure connection ...</p>
          <p>&gt; handshake: TLS 1.3 OK</p>
          <p className="text-accent">&gt; access granted</p>
        </div>
        <p className="mt-10 font-mono text-[10px] uppercase text-muted-foreground">
          Tap or press any key to skip
        </p>
      </div>
    </div>
  );
}