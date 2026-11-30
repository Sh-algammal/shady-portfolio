import { useEffect, useRef } from "react";

const GLYPHS = "01ABCDEF#$%&@";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || !context || reducedMotion.matches) return;

    let frame = 0;
    let lastDraw = 0;
    let width = 0;
    let height = 0;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const spacing = width < 640 ? 26 : 30;
      columns = Math.ceil(width / spacing);
      drops = Array.from({ length: columns }, () => Math.random() * -24);
    };

    const draw = (timestamp: number) => {
      const mobile = width < 640;
      const cadence = mobile ? 190 : 100;
      if (timestamp - lastDraw >= cadence) {
        lastDraw = timestamp;
        context.clearRect(0, 0, width, height);
        context.font = `${mobile ? 10 : 12}px "JetBrains Mono", monospace`;
        const primary = getComputedStyle(document.documentElement)
          .getPropertyValue("--primary")
          .trim();
        const accent = getComputedStyle(document.documentElement)
          .getPropertyValue("--accent")
          .trim();

        for (let column = 0; column < columns; column += 1) {
          const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0";
          context.fillStyle = column % 7 === 0 ? accent : primary;
          context.globalAlpha = column % 7 === 0 ? 0.35 : 0.2;
          context.fillText(glyph, column * (mobile ? 26 : 30), (drops[column] ?? 0) * 18);
          drops[column] = (drops[column] ?? 0) + (mobile ? 0.45 : 0.78);
          if ((drops[column] ?? 0) * 18 > height && Math.random() > 0.98) drops[column] = 0;
        }
        context.globalAlpha = 1;
      }
      frame = window.requestAnimationFrame(draw);
    };

    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        window.cancelAnimationFrame(frame);
        context.clearRect(0, 0, width, height);
      } else {
        resize();
        frame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize, { passive: true });
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="matrix-rain" />;
}