import { useMemo, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Upload, X } from "lucide-react";
import { industries, products } from "@/data/site";
import { DemoBadge } from "./DemoBadge";

const positions = ["Left chest", "Full back", "Left sleeve"] as const;
type Position = (typeof positions)[number];

const brandingCost: Record<string, number> = { Embroidery: 6.5, Print: 4.5 };
const sizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;

type Line = { productId: string; qty: number; branding: "Embroidery" | "Print"; position: Position };

export function BuildYourKit({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [industry, setIndustry] = useState<string | null>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [logo, setLogo] = useState<string | null>(null);
  const [logoPos, setLogoPos] = useState<Position>("Left chest");
  const [delivery, setDelivery] = useState<"standard" | "rush">("standard");
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const suggested = useMemo(() => {
    const ind = industries.find((i) => i.slug === industry);
    return ind ? products.filter((p) => ind.recommended.includes(p.id)) : products;
  }, [industry]);

  const toggleProduct = (id: string) => {
    setLines((prev) =>
      prev.find((l) => l.productId === id)
        ? prev.filter((l) => l.productId !== id)
        : [...prev, { productId: id, qty: 10, branding: "Embroidery", position: "Left chest" }],
    );
  };

  const estimate = useMemo(() => {
    const base = lines.reduce((sum, l) => {
      const p = products.find((x) => x.id === l.productId);
      return sum + (p?.from ?? 0) * l.qty + brandingCost[l.branding] * l.qty;
    }, 0);
    const shipping = delivery === "rush" ? 45 : 0;
    return base + shipping;
  }, [lines, delivery]);

  const steps = ["Industry", "Garments", "Sizes", "Branding", "Logo", "Preview", "Delivery", "Quote"];

  const canAdvance = () => {
    if (step === 0) return !!industry;
    if (step === 1) return lines.length > 0;
    if (step === 4) return !!logo;
    return true;
  };

  const handleFile = (f: File) => {
    const url = URL.createObjectURL(f);
    setLogo(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center bg-foreground/60 backdrop-blur-sm sm:p-6">
      <div className="relative flex w-full max-w-6xl flex-col overflow-hidden bg-background sm:rounded-lg">
        <header className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="display text-2xl">Build Your Kit</span>
            <DemoBadge />
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-accent">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-6 py-3 text-[10px] uppercase tracking-[0.18em]">
          {steps.map((s, i) => (
            <button
              key={s}
              onClick={() => i < step && setStep(i)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 transition ${
                i === step ? "bg-foreground text-background" : i < step ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {String(i + 1).padStart(2, "0")} · {s}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8 md:px-10 md:py-12">
          {submitted ? (
            <Success onClose={onClose} total={estimate} />
          ) : step === 0 ? (
            <StepIndustry value={industry} onChange={setIndustry} />
          ) : step === 1 ? (
            <StepGarments suggested={suggested} lines={lines} onToggle={toggleProduct} />
          ) : step === 2 ? (
            <StepSizes lines={lines} setLines={setLines} />
          ) : step === 3 ? (
            <StepBranding lines={lines} setLines={setLines} />
          ) : step === 4 ? (
            <StepLogo logo={logo} onPick={() => fileRef.current?.click()} onFile={handleFile} inputRef={fileRef} />
          ) : step === 5 ? (
            <StepPreview logo={logo} position={logoPos} setPosition={setLogoPos} />
          ) : step === 6 ? (
            <StepDelivery value={delivery} onChange={setDelivery} />
          ) : (
            <StepQuote lines={lines} logo={logo} position={logoPos} delivery={delivery} total={estimate} />
          )}
        </div>

        {!submitted && (
          <footer className="flex items-center justify-between border-t border-border px-6 py-4">
            <button
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground hover:text-foreground disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" /> Back
            </button>
            <div className="text-right">
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Est. demo quote</div>
              <div className="display text-2xl">£{estimate.toFixed(0)}</div>
            </div>
            {step < steps.length - 1 ? (
              <button
                disabled={!canAdvance()}
                onClick={() => setStep((s) => s + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background disabled:opacity-30"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={() => setSubmitted(true)}
                className="rounded-full bg-[var(--color-ember)] px-5 py-2.5 text-sm text-background"
              >
                Submit demo enquiry
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}

function StepIndustry({ value, onChange }: { value: string | null; onChange: (v: string) => void }) {
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Where does your team work?</h3>
      <p className="mt-3 max-w-lg text-muted-foreground">We'll recommend garments and bundles that suit your industry.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((i) => (
          <button
            key={i.slug}
            onClick={() => onChange(i.slug)}
            className={`group relative overflow-hidden rounded-md border text-left transition ${
              value === i.slug ? "border-foreground" : "border-border hover:border-foreground/50"
            }`}
          >
            <img src={i.image} alt={i.name} loading="lazy" className="aspect-[4/5] w-full object-cover transition group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent p-4 text-background">
              <div className="text-sm font-medium">{i.name}</div>
            </div>
            {value === i.slug && (
              <div className="absolute right-3 top-3 rounded-full bg-background p-1.5 text-foreground">
                <Check className="h-3.5 w-3.5" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepGarments({ suggested, lines, onToggle }: { suggested: typeof products; lines: Line[]; onToggle: (id: string) => void }) {
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Choose garments</h3>
      <p className="mt-3 text-muted-foreground">Recommended for you based on industry.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {suggested.map((p) => {
          const active = lines.find((l) => l.productId === p.id);
          return (
            <button
              key={p.id}
              onClick={() => onToggle(p.id)}
              className={`group overflow-hidden rounded-md border text-left transition ${
                active ? "border-foreground" : "border-border hover:border-foreground/40"
              }`}
            >
              <div className="aspect-square overflow-hidden bg-muted">
                <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-105" />
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="text-sm font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">From £{p.from}</div>
                </div>
                <div className={`grid h-8 w-8 place-items-center rounded-full border ${active ? "border-foreground bg-foreground text-background" : "border-border"}`}>
                  {active ? <Check className="h-4 w-4" /> : "+"}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepSizes({ lines, setLines }: { lines: Line[]; setLines: (l: Line[]) => void }) {
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Quantities & sizes</h3>
      <div className="mt-8 space-y-4">
        {lines.map((l, idx) => {
          const p = products.find((x) => x.id === l.productId)!;
          return (
            <div key={l.productId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-md border border-border bg-card p-4 sm:grid-cols-[80px_1fr_auto]">
              <img src={p.image} alt="" className="hidden h-20 w-20 rounded object-cover sm:block" />
              <div className="min-w-0">
                <div className="font-medium">{p.name}</div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {sizes.map((s) => (
                    <span key={s} className="rounded border border-border px-1.5 py-0.5 text-[10px] uppercase text-muted-foreground">{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setLines(lines.map((x, i) => (i === idx ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))
                  }
                  className="grid h-8 w-8 place-items-center rounded-full border border-border"
                >−</button>
                <span className="w-8 text-center font-medium">{l.qty}</span>
                <button
                  onClick={() =>
                    setLines(lines.map((x, i) => (i === idx ? { ...x, qty: x.qty + 1 } : x)))
                  }
                  className="grid h-8 w-8 place-items-center rounded-full border border-border"
                >+</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepBranding({ lines, setLines }: { lines: Line[]; setLines: (l: Line[]) => void }) {
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Embroidery or print?</h3>
      <div className="mt-8 space-y-4">
        {lines.map((l, idx) => {
          const p = products.find((x) => x.id === l.productId)!;
          return (
            <div key={l.productId} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-md border border-border bg-card p-4">
              <div className="min-w-0">
                <div className="font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">£{brandingCost[l.branding]} branding per unit</div>
              </div>
              <div className="flex gap-2">
                {(["Embroidery", "Print"] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setLines(lines.map((x, i) => (i === idx ? { ...x, branding: b } : x)))}
                    className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-wider ${
                      l.branding === b ? "border-foreground bg-foreground text-background" : "border-border"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StepLogo({ logo, onPick, onFile, inputRef }: { logo: string | null; onPick: () => void; onFile: (f: File) => void; inputRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Upload your logo</h3>
      <p className="mt-3 text-muted-foreground">PNG, JPG or SVG. Preview only — nothing is uploaded to a server.</p>
      <div
        onClick={onPick}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) onFile(f);
        }}
        className="mt-8 grid aspect-[3/1] cursor-pointer place-items-center rounded-md border-2 border-dashed border-border bg-muted/40 p-8 text-center transition hover:border-foreground/60"
      >
        {logo ? (
          <img src={logo} alt="Your logo" className="max-h-40 object-contain" />
        ) : (
          <div>
            <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
            <div className="font-medium">Drag & drop your logo</div>
            <div className="text-xs text-muted-foreground">or click to browse</div>
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
    </div>
  );
}

function StepPreview({ logo, position, setPosition }: { logo: string | null; position: Position; setPosition: (p: Position) => void }) {
  const hoodie = products[0].image;
  const style: Record<Position, React.CSSProperties> = {
    "Left chest": { top: "32%", left: "36%", width: "12%" },
    "Full back": { top: "28%", left: "30%", width: "40%" },
    "Left sleeve": { top: "45%", left: "12%", width: "8%" },
  };
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
      <div className="relative overflow-hidden rounded-md bg-muted">
        <img src={hoodie} alt="Garment preview" className="w-full" />
        {logo && (
          <img
            src={logo}
            alt=""
            className="absolute drop-shadow"
            style={style[position]}
          />
        )}
      </div>
      <div className="lg:w-64">
        <div className="eyebrow text-muted-foreground">Placement</div>
        <div className="mt-3 flex flex-col gap-2">
          {positions.map((p) => (
            <button
              key={p}
              onClick={() => setPosition(p)}
              className={`rounded-md border px-4 py-3 text-left text-sm transition ${
                p === position ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/40"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepDelivery({ value, onChange }: { value: "standard" | "rush"; onChange: (v: "standard" | "rush") => void }) {
  const opts = [
    { id: "standard" as const, name: "Standard UK", days: "7–10 working days", price: "Included" },
    { id: "rush" as const, name: "Rush production", days: "3–5 working days", price: "+£45" },
  ];
  return (
    <div>
      <h3 className="display text-4xl md:text-5xl">Delivery</h3>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {opts.map((o) => (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            className={`rounded-md border p-6 text-left transition ${
              value === o.id ? "border-foreground bg-card" : "border-border hover:border-foreground/40"
            }`}
          >
            <div className="font-medium">{o.name}</div>
            <div className="mt-1 text-sm text-muted-foreground">{o.days}</div>
            <div className="mt-4 display text-2xl">{o.price}</div>
          </button>
        ))}
      </div>
    </div>
  );
}

function StepQuote({ lines, logo, position, delivery, total }: { lines: Line[]; logo: string | null; position: Position; delivery: string; total: number }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div>
        <h3 className="display text-4xl md:text-5xl">Your estimated quote</h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          Review the summary. Submitting sends a demo enquiry only — no real order is created.
        </p>
        <div className="mt-8 divide-y divide-border rounded-md border border-border bg-card">
          {lines.map((l) => {
            const p = products.find((x) => x.id === l.productId)!;
            return (
              <div key={l.productId} className="grid grid-cols-[64px_1fr_auto] items-center gap-4 p-4">
                <img src={p.image} alt="" className="h-16 w-16 rounded object-cover" />
                <div>
                  <div className="font-medium">{p.name}</div>
                  <div className="text-xs text-muted-foreground">Qty {l.qty} · {l.branding} · {position}</div>
                </div>
                <div className="font-medium">£{((p.from + 6.5) * l.qty).toFixed(0)}</div>
              </div>
            );
          })}
        </div>
      </div>
      <aside className="rounded-md border border-border bg-card p-6">
        <div className="eyebrow text-muted-foreground">Summary</div>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between"><dt>Garments & branding</dt><dd>£{(total - (delivery === "rush" ? 45 : 0)).toFixed(0)}</dd></div>
          <div className="flex justify-between"><dt>Delivery ({delivery})</dt><dd>{delivery === "rush" ? "£45" : "Included"}</dd></div>
        </dl>
        <div className="hairline mt-6 pt-4">
          <div className="flex items-end justify-between">
            <span className="eyebrow text-muted-foreground">Estimated total</span>
            <span className="display text-3xl">£{total.toFixed(0)}</span>
          </div>
        </div>
        {logo && (
          <div className="mt-6 rounded border border-border bg-background p-3">
            <div className="mb-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Logo preview</div>
            <img src={logo} alt="" className="max-h-16 object-contain" />
          </div>
        )}
      </aside>
    </div>
  );
}

function Success({ onClose, total }: { onClose: () => void; total: number }) {
  return (
    <div className="mx-auto max-w-lg py-10 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-foreground text-background">
        <Check className="h-7 w-7" />
      </div>
      <h3 className="display mt-6 text-4xl">Demo enquiry received</h3>
      <p className="mt-3 text-muted-foreground">
        Your estimated quote of <span className="text-foreground font-medium">£{total.toFixed(0)}</span> would now trigger an artwork proof, delivered to your inbox within one business day.
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
        Demo only — no real quote has been submitted
      </p>
      <button
        onClick={onClose}
        className="mt-8 rounded-full bg-foreground px-6 py-3 text-sm text-background"
      >
        Close
      </button>
    </div>
  );
}
