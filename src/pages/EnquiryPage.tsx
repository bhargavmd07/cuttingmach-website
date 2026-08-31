import { useState, useMemo } from "react";
import {
  EnquiryInput,
  Scale,
  FabricGroup,
  recommend,
  formatUsd,
  FABRIC_LABELS,
  SCALE_LABELS,
  scaleName,
  fabricName,
} from "@/lib/machines";
import { Pill, Section } from "@/components/ui/primitives";
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Layers,
  ChevronRight,
  Sliders,
  DollarSign,
  Users,
  Cpu,
  Target,
  ArrowRight,
} from "lucide-react";

export function EnquiryPage({
  onNavigate,
  onSelectMachineCategory,
}: {
  onNavigate: (tab: string) => void;
  onSelectMachineCategory?: (category: string) => void;
}) {
  const [budget, setBudget] = useState<number>(45000);
  const [scale, setScale] = useState<Scale>("sme");
  const [fabrics, setFabrics] = useState<FabricGroup[]>([
    "woven-light",
    "knit-stretch",
  ]);
  const [plyTarget, setPlyTarget] = useState<number>(30);
  const [workforce, setWorkforce] = useState<number>(12);
  const [automation, setAutomation] = useState<"manual" | "semi" | "full">("semi");
  const [priority, setPriority] = useState<"cost" | "accuracy" | "speed" | "flexibility">(
    "accuracy"
  );

  const toggleFabric = (f: FabricGroup) => {
    if (fabrics.includes(f)) {
      if (fabrics.length > 1) {
        setFabrics(fabrics.filter((item) => item !== f));
      }
    } else {
      setFabrics([...fabrics, f]);
    }
  };

  const applyPreset = (presetKey: string) => {
    if (presetKey === "boutique") {
      setBudget(8000);
      setScale("boutique");
      setFabrics(["woven-light", "knit-stretch"]);
      setPlyTarget(12);
      setWorkforce(4);
      setAutomation("manual");
      setPriority("flexibility");
    } else if (presetKey === "denim") {
      setBudget(220000);
      setScale("industrial");
      setFabrics(["denim", "woven-heavy"]);
      setPlyTarget(120);
      setWorkforce(35);
      setAutomation("full");
      setPriority("speed");
    } else if (presetKey === "sportswear") {
      setBudget(45000);
      setScale("sme");
      setFabrics(["knit-stretch", "technical"]);
      setPlyTarget(2);
      setWorkforce(8);
      setAutomation("semi");
      setPriority("accuracy");
    } else if (presetKey === "technical") {
      setBudget(180000);
      setScale("industrial");
      setFabrics(["technical", "composite"]);
      setPlyTarget(20);
      setWorkforce(15);
      setAutomation("full");
      setPriority("accuracy");
    }
  };

  const inputData: EnquiryInput = {
    budget,
    scale,
    fabrics,
    plyTarget,
    workforce,
    automation,
    priority,
  };

  const recommendations = useMemo(() => recommend(inputData), [
    budget,
    scale,
    fabrics,
    plyTarget,
    workforce,
    automation,
    priority,
  ]);

  const topShortlist = recommendations.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* HEADER */}
      <section className="bg-surface border-b border-border/80 px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            DECISION ENGINE
          </div>
          <h1 className="headline-lg text-foreground">Find Your Machine</h1>
          <p className="lede max-w-2xl text-muted-foreground">
            Tune your floor parameters below. Our scoring engine benchmarks your budget, ply height,
            and fabric types to generate an instant ranked shortlist.
          </p>

          {/* PRESETS */}
          <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground font-medium flex items-center gap-1">
              <Sliders className="h-3.5 w-3.5" /> Quick Presets:
            </span>
            <button
              type="button"
              onClick={() => applyPreset("boutique")}
              className="bg-background border border-border px-3 py-1 rounded-full text-foreground hover:bg-surface font-medium"
            >
              Boutique Studio
            </button>
            <button
              type="button"
              onClick={() => applyPreset("denim")}
              className="bg-background border border-border px-3 py-1 rounded-full text-foreground hover:bg-surface font-medium"
            >
              Denim High-Ply (50k pcs)
            </button>
            <button
              type="button"
              onClick={() => applyPreset("sportswear")}
              className="bg-background border border-border px-3 py-1 rounded-full text-foreground hover:bg-surface font-medium"
            >
              Sportswear & Sublimated
            </button>
            <button
              type="button"
              onClick={() => applyPreset("technical")}
              className="bg-background border border-border px-3 py-1 rounded-full text-foreground hover:bg-surface font-medium"
            >
              Technical & Composites
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FORM + SHORTLIST */}
      <Section className="py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* INPUT FORM (5 COLS) */}
          <div className="lg:col-span-5 bg-background rounded-3xl p-6 sm:p-7 border border-border shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-border/80 pb-4">
              <h2 className="text-base font-bold text-foreground flex items-center gap-2">
                <Sliders className="h-4 w-4 text-primary" />
                Floor Parameters
              </h2>
              <button
                type="button"
                onClick={() => applyPreset("sportswear")}
                className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
            </div>

            {/* 1. BUDGET */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Equipment Budget:</span>
                <span className="font-mono font-bold text-primary text-sm">
                  {formatUsd(budget)}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="400000"
                step="1000"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>$1k (Manual)</span>
                <span>$100k (CNC Entry)</span>
                <span>$400k (Mega Line)</span>
              </div>
            </div>

            {/* 2. PRODUCTION SCALE */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground block">
                Production Scale:
              </label>
              <div className="grid grid-cols-1 gap-1.5 text-xs">
                {(["sample", "boutique", "sme", "industrial", "mega"] as Scale[]).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    onClick={() => setScale(sc)}
                    className={`px-3 py-2 rounded-xl text-left font-medium transition-all flex items-center justify-between ${
                      scale === sc
                        ? "bg-onyx text-onyx-foreground font-semibold shadow-sm"
                        : "bg-surface text-muted-foreground hover:text-foreground border border-border"
                    }`}
                  >
                    <span>{scaleName(sc)}</span>
                    <span className="text-[10px] opacity-70">
                      {sc === "sample" && "<200 pcs"}
                      {sc === "boutique" && "200-2k pcs"}
                      {sc === "sme" && "2k-20k pcs"}
                      {sc === "industrial" && "20k-150k pcs"}
                      {sc === "mega" && "150k+ pcs"}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. FABRIC GROUPS */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-foreground block">
                Fabric Categories (Multi-select):
              </label>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(FABRIC_LABELS) as FabricGroup[]).map((fg) => {
                  const isSelected = fabrics.includes(fg);
                  return (
                    <button
                      key={fg}
                      type="button"
                      onClick={() => toggleFabric(fg)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        isSelected
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-surface text-muted-foreground border border-border hover:text-foreground"
                      }`}
                    >
                      {fabricName(fg)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. PLY TARGET */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Target Ply Height:</span>
                <span className="font-mono font-bold text-primary text-sm">
                  {plyTarget} plies
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="250"
                step="1"
                value={plyTarget}
                onChange={(e) => setPlyTarget(Number(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>1 ply (Single-ply / MTM)</span>
                <span>60 plies</span>
                <span>250 plies (Heavy Bulk)</span>
              </div>
            </div>

            {/* 5. WORKFORCE */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Cutting Room Workforce:</span>
                <span className="font-mono font-bold text-primary text-sm">
                  {workforce} operators
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="80"
                step="1"
                value={workforce}
                onChange={(e) => setWorkforce(Number(e.target.value))}
                className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* 6. AUTOMATION & PRIORITY */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Automation:</label>
                <select
                  value={automation}
                  onChange={(e) => setAutomation(e.target.value as any)}
                  className="w-full bg-surface border border-border rounded-xl px-2.5 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="manual">Manual</option>
                  <option value="semi">Semi-Automated</option>
                  <option value="full">Full CNC Auto</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Primary Focus:</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full bg-surface border border-border rounded-xl px-2.5 py-2 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="cost">Low Capital Cost</option>
                  <option value="accuracy">High Precision</option>
                  <option value="speed">Speed & Volume</option>
                  <option value="flexibility">Style Flexibility</option>
                </select>
              </div>
            </div>
          </div>

          {/* SCORED SHORTLIST (7 COLS) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-foreground">Ranked Shortlist</h2>
                <p className="text-xs text-muted-foreground">
                  Top matches scored based on budget headroom, volume scale, and fabric group ratings.
                </p>
              </div>
              <span className="text-xs font-mono font-semibold bg-surface border border-border px-2.5 py-1 rounded-full text-foreground">
                {topShortlist.length} Matches
              </span>
            </div>

            <div className="space-y-4">
              {topShortlist.map((rec, index) => {
                const isBest = index === 0;
                const scoreColor =
                  rec.score >= 80
                    ? "bg-emerald-500 text-white"
                    : rec.score >= 60
                    ? "bg-blue-600 text-white"
                    : "bg-amber-600 text-white";

                return (
                  <div
                    key={rec.machine.id}
                    className={`bg-background rounded-2xl border p-5 sm:p-6 shadow-sm transition-all relative overflow-hidden ${
                      isBest
                        ? "border-primary shadow-md ring-1 ring-primary/20"
                        : "border-border"
                    }`}
                  >
                    {isBest && (
                      <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-0.5 rounded-bl-lg uppercase tracking-wider">
                        Top Recommendation
                      </div>
                    )}

                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-bold text-muted-foreground">
                              #{index + 1}
                            </span>
                            <span className="text-xs font-semibold text-primary">
                              {rec.machine.category}
                            </span>
                          </div>
                          <h3 className="text-base sm:text-lg font-bold text-foreground mt-0.5">
                            {rec.machine.name}
                          </h3>
                        </div>

                        <div className="flex flex-col items-end">
                          <span
                            className={`inline-flex items-center justify-center font-mono font-bold text-xs px-2.5 py-1 rounded-full shadow-sm ${scoreColor}`}
                          >
                            {rec.score}% Match
                          </span>
                          <span className="font-mono text-xs font-bold text-foreground mt-1">
                            {formatUsd(rec.machine.priceMin)} ? {formatUsd(rec.machine.priceMax)}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {rec.machine.summary}
                      </p>

                      {/* REASONS */}
                      {rec.reasons.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                            Why it fits:
                          </div>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {rec.reasons.map((r, rIdx) => (
                              <li key={rIdx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* CAUTIONS */}
                      {rec.cautions.length > 0 && (
                        <div className="space-y-1.5 pt-1">
                          <div className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                            Points of attention:
                          </div>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {rec.cautions.map((c, cIdx) => (
                              <li key={cIdx} className="flex items-start gap-1.5">
                                <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* SPECS STRIP & BUTTON */}
                      <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <span>Max {rec.machine.plyMax} plies</span>
                          <span>?</span>
                          <span className="truncate max-w-[200px]">
                            {rec.machine.makers.slice(0, 2).join(", ")}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            if (onSelectMachineCategory) {
                              onSelectMachineCategory(rec.machine.category);
                            }
                            onNavigate("machines");
                          }}
                          className="font-semibold text-primary hover:underline flex items-center gap-1"
                        >
                          View Full Specs <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
