import { useEffect, useState } from "react";

const tickerItems = [
  "TLS 1.3 SECURE",
  "NODE: TANTA-EG",
  "STATUS: OPEN TO WORK",
  "FOCUS: NETWORKING + CYBER",
  "CCNA: IN PROGRESS",
  "RED TEAM: LEARNING",
  "ALSO: BACKEND / LARAVEL",
];

function TickerRun() {
  return (
    <span className="ops-ticker__run">
      {tickerItems.map((item) => (
        <span key={item} className="ops-ticker__item">
          <span aria-hidden="true">◆</span> {item}
        </span>
      ))}
    </span>
  );
}

export function OperationsBar() {
  const [cairoTime, setCairoTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Cairo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const updateTime = () => setCairoTime(formatter.format(new Date()));
    updateTime();
    const interval = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="ops-bar fixed inset-x-0 top-0 z-[60] flex h-8 items-center border-b border-hairline bg-background/95">
      <div className="ops-ticker min-w-0 flex-1 overflow-hidden">
        <div className="ops-ticker__track" aria-label={tickerItems.join(" · ")}>
          <TickerRun />
          <span className="ops-ticker__run" aria-hidden="true">
            <TickerRun />
          </span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2 border-l border-hairline px-3 font-mono text-[10px] text-primary sm:px-4 sm:text-xs">
        <span className="hidden text-muted-foreground sm:inline">CAIRO</span>
        <time aria-label="Current time in Cairo">{cairoTime}</time>
      </div>
    </div>
  );
}