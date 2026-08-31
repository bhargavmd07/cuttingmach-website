import { MACHINES, formatUsd } from "@/lib/machines";
import { Pill, CtaLink, Section } from "@/components/ui/primitives";
import {
  Sparkles,
  ArrowRight,
  Layers,
  Cpu,
  Zap,
  Gauge,
  Workflow,
  CheckCircle2,
  PackageCheck,
  ChevronRight,
  ShieldCheck,
  Award,
} from "lucide-react";

export function HomePage({
  onNavigate,
  onSelectMachineCategory,
}: {
  onNavigate: (tab: string) => void;
  onSelectMachineCategory?: (category: string) => void;
}) {
  const featuredMachines = MACHINES.slice(0, 6);

  const workflowSteps = [
    {
      number: "01",
      title: "Spread",
      subtitle: "Tensionless Laying",
      desc: "Manual or automated spreading carriages lay up to 250 fabric plies onto pin or air-cushioned tables with optical edge alignment.",
      stats: "0 - 250 plies",
    },
    {
      number: "02",
      title: "Mark",
      subtitle: "CAD Nesting & Projection",
      desc: "Algorithmic marker generation maximises fabric yield (typically 84?91%). Digital overhead projectors or plotted craft paper guide the cut line.",
      stats: "88%+ yield",
    },
    {
      number: "03",
      title: "Cut",
      subtitle: "Multi-Physics Severing",
      desc: "Reciprocating knives, vacuum CNC bristle beds, CO2 laser beams, or ultrasonic sonotrodes cut profiles within ?0.5 mm tolerance.",
      stats: "?0.5 mm precision",
    },
    {
      number: "04",
      title: "Bundle",
      subtitle: "Sorting & Tracking",
      desc: "Cut parts are shade-matched, labeled with barcoded tickets, and bundled for downstream sewing line distribution without cross-ply contamination.",
      stats: "100% traceability",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* ONYX HERO PANEL */}
      <section className="onyx-panel px-5 py-20 sm:py-28 text-center relative overflow-hidden border-b border-neutral-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-neutral-800/40 via-transparent to-transparent pointer-events-none" />
        
        <div className="mx-auto max-w-4xl space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-700/80 bg-neutral-900/80 px-3.5 py-1.5 text-[12px] font-medium text-neutral-300 backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            Cutting Room Engineering Reference 2026
          </div>

          <div className="space-y-4">
            <h1 className="headline-xl font-bold tracking-tight text-white max-w-3xl mx-auto">
              Precision, by the ply.
            </h1>
            <p className="lede max-w-2xl mx-auto text-neutral-300 font-normal">
              An independent engineering directory, comparative benchmark, and decision engine
              for apparel, upholstery, and technical textile cutting machinery.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("enquiry")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-neutral-950 shadow-lg transition-all hover:bg-neutral-100 hover:scale-[1.02] active:scale-98"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              Find Your Machine
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("machines")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/60 px-6 py-3 text-[14px] font-medium text-neutral-200 transition-all hover:bg-neutral-800"
            >
              <Layers className="h-4 w-4 text-neutral-400" />
              Explore All 10 Classes
            </button>
          </div>

          {/* STATS BAND */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 border-t border-neutral-800/80 mt-10">
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">10</div>
              <div className="text-[12px] text-neutral-400 mt-0.5">Machine Classes</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">30+</div>
              <div className="text-[12px] text-neutral-400 mt-0.5">Global Makers</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">1?250</div>
              <div className="text-[12px] text-neutral-400 mt-0.5">Plies Supported</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/60">
              <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">$150?$400k</div>
              <div className="text-[12px] text-neutral-400 mt-0.5">Indicative Cost</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-STAGE WORKFLOW */}
      <Section tone="surface" className="border-b border-border/80">
        <div className="space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="eyebrow uppercase">Workflow Architecture</span>
            <h2 className="headline-lg text-foreground">Spread / Mark / Cut / Bundle</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              The four foundational phases of industrial cutting. Every machine in our database
              solves a specific bottleneck in this sequential process.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => (
              <div
                key={step.number}
                className="bg-background rounded-2xl p-6 border border-border/90 shadow-sm space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xl font-bold text-primary">{step.number}</span>
                  <span className="text-[11px] font-semibold bg-surface border border-border px-2 py-0.5 rounded-full text-muted-foreground">
                    {step.stats}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <div className="text-xs font-semibold text-primary/80">{step.subtitle}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed pt-1">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* FEATURED TECHNOLOGY GRID */}
      <Section className="border-b border-border/80">
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="eyebrow uppercase">Catalogue Preview</span>
              <h2 className="headline-lg text-foreground">Featured Cutting Technologies</h2>
              <p className="text-muted-foreground text-sm">
                From handheld manual knives to heavy-duty automated vacuum CNC systems.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("machines")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
            >
              View all 10 machines
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMachines.map((m) => (
              <div
                key={m.id}
                className="bg-background rounded-2xl p-6 border border-border shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                      {m.category}
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground">
                      {formatUsd(m.priceMin)} ? {formatUsd(m.priceMax)}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      {m.name}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {m.summary}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-border/60 grid grid-cols-2 gap-2 text-[11px]">
                    <div>
                      <span className="text-muted-foreground">Max Plies:</span>
                      <div className="font-semibold text-foreground">{m.plyMax} layers</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Key Makers:</span>
                      <div className="font-semibold text-foreground truncate">
                        {m.makers.slice(0, 2).join(", ")}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-4 border-t border-border/50 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {m.scales.map((s) => s.toUpperCase()).join(" ? ")}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectMachineCategory) {
                        onSelectMachineCategory(m.category);
                      }
                      onNavigate("machines");
                    }}
                    className="text-xs font-semibold text-foreground flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    Details <ChevronRight className="h-3.5 w-3.5 text-primary" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* RECOMMENDER CTA BANNER */}
      <Section tone="surface">
        <div className="bg-onyx rounded-3xl p-8 sm:p-12 text-white border border-neutral-800 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl space-y-6 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 border border-blue-400/30 px-3 py-1 text-xs font-medium text-blue-300">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Match Algorithm
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Not sure which cutter fits your floor?
            </h2>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              Enter your monthly volume, fabric types, budget, and workforce parameters into our
              scoring engine to receive an instant, ranked shortlist with technical pros and cautions.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate("enquiry")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-neutral-950 hover:bg-neutral-100 transition-all shadow-md"
              >
                Launch Machinery Recommender
                <ArrowRight className="h-4 w-4 text-blue-600" />
              </button>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
