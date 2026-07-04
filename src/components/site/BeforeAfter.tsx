import { useRef, useState } from "react";
import before from "@/assets/before-plain.jpg";
import after from "@/assets/after-branded.jpg";

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const set = (clientX: number) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, p)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-xl bg-muted shadow-card"
      onMouseDown={(e) => { dragging.current = true; set(e.clientX); }}
      onMouseMove={(e) => dragging.current && set(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => { dragging.current = true; set(e.touches[0].clientX); }}
      onTouchMove={(e) => dragging.current && set(e.touches[0].clientX)}
      onTouchEnd={() => (dragging.current = false)}
    >
      <img src={after} alt="Branded hoodie" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <img src={before} alt="Plain hoodie" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${(100 / pos) * 100}%` }} />
      </div>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }}>
        <div className="h-full w-px bg-background/90" />
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-background/90 bg-background/95 px-3 py-2 text-[10px] uppercase tracking-[0.2em] text-foreground shadow">
          Drag
        </div>
      </div>
      <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em]">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-foreground px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-background">After</span>
    </div>
  );
}
