import { useState } from "react";
import { MACHINES, MachineCategory, formatUsd, FABRIC_LABELS, scaleName } from "@/lib/machines";
import { Pill, Section } from "@/components/ui/primitives";
import {
  Layers,
  Search,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Zap,
  Maximize2,
  Users,
  Gauge,
  Sparkles,
} from "lucide-react";

export function MachinesPage({
  initialCategory,
  onNavigate,
}: {
  initialCategory?: string;
  onNavigate: (tab: string) => void;
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || "All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ["All", ...Array.from(new Set(MACHINES.map((m) => m.category)))];

  const filteredMachines = MACHINES.filter((machine) => {
    const matchesCategory = selectedCategory === "All" || machine.category === selectedCategory;
    const matchesSearch =
      machine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      machine.makers.some((maker) => maker.toLowerCase().includes(searchQuery.toLowerCase())) ||
      machine.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="flex flex-col">
      {/* PAGE HEADER */}
      <section className="bg-surface border-b border-border/80 px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Layers className="h-4 w-4" />
            EQUIPMENT DIRECTORY
          </div>
          <h1 className="headline-lg text-foreground">Machine Catalogue</h1>
          <p className="lede max-w-2xl text-muted-foreground">
            Complete technical breakdown of 10 industrial cutting classes, pricing tiers,
            footprints, throughput limits, and known manufacturers.
          </p>

          {/* SEARCH & FILTERS */}
          <div className="pt-4 space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by machine name, maker (e.g. Eastman, Gerber)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-border bg-background pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    selectedCategory === cat
                      ? "bg-onyx text-onyx-foreground shadow-sm"
                      : "bg-background text-muted-foreground border border-border hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATALOGUE LIST */}
      <Section className="py-12">
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Showing {filteredMachines.length} of {MACHINES.length} machine classes</span>
            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className="text-primary hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>

          <div className="space-y-4">
            {filteredMachines.map((machine) => {
              const isExpanded = expandedId === machine.id;

              return (
                <div
                  key={machine.id}
                  className="bg-background rounded-2xl border border-border overflow-hidden transition-all shadow-sm hover:border-border/80"
                >
                  {/* CARD HEADER */}
                  <div
                    onClick={() => toggleExpand(machine.id)}
                    className="p-5 sm:p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none hover:bg-surface/50 transition-colors"
                  >
                    <div className="space-y-1.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                          {machine.category}
                        </span>
                        <span className="font-mono text-xs font-bold text-foreground bg-surface px-2 py-0.5 rounded-full border border-border">
                          {formatUsd(machine.priceMin)} ? {formatUsd(machine.priceMax)}
                        </span>
                        <span className="text-xs text-muted-foreground font-medium">
                          Up to {machine.plyMax} plies
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-foreground">{machine.name}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 max-w-3xl">
                        {machine.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <button
                        type="button"
                        className="flex items-center gap-1 text-xs font-semibold text-primary"
                      >
                        {isExpanded ? "Collapse" : "Specifications"}
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* EXPANDED DETAILS */}
                  {isExpanded && (
                    <div className="border-t border-border/80 bg-surface/30 p-5 sm:p-6 space-y-6 animate-in fade-in slide-in-from-top-1 duration-200">
                      {/* SPECS GRID */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-background border border-border">
                          <div className="text-muted-foreground font-medium flex items-center gap-1">
                            <Layers className="h-3.5 w-3.5 text-primary" /> Max Plies
                          </div>
                          <div className="font-bold text-foreground text-sm mt-1">{machine.plyMax}</div>
                        </div>

                        <div className="p-3 rounded-xl bg-background border border-border">
                          <div className="text-muted-foreground font-medium flex items-center gap-1">
                            <Maximize2 className="h-3.5 w-3.5 text-primary" /> Height
                          </div>
                          <div className="font-bold text-foreground text-sm mt-1">
                            {machine.compressedHeightMm ? `${machine.compressedHeightMm} mm` : "N/A"}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-background border border-border">
                          <div className="text-muted-foreground font-medium flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-primary" /> Operators
                          </div>
                          <div className="font-bold text-foreground text-xs mt-1 truncate">
                            {machine.operators}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-background border border-border">
                          <div className="text-muted-foreground font-medium flex items-center gap-1">
                            <Zap className="h-3.5 w-3.5 text-primary" /> Power
                          </div>
                          <div className="font-bold text-foreground text-xs mt-1 truncate">
                            {machine.power}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-background border border-border col-span-2 sm:col-span-2">
                          <div className="text-muted-foreground font-medium flex items-center gap-1">
                            <Gauge className="h-3.5 w-3.5 text-primary" /> Footprint
                          </div>
                          <div className="font-bold text-foreground text-xs mt-1 truncate">
                            {machine.footprint}
                          </div>
                        </div>
                      </div>

                      {/* THROUGHPUT NOTE */}
                      <div className="bg-background rounded-xl p-3.5 border border-border text-xs">
                        <span className="font-semibold text-foreground">Throughput: </span>
                        <span className="text-muted-foreground">{machine.throughput}</span>
                      </div>

                      {/* STRENGTHS & LIMITATIONS */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-4 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            Core Strengths & Advantages
                          </div>
                          <ul className="space-y-1.5 text-xs text-muted-foreground">
                            {machine.strengths.map((str, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-emerald-500 font-bold">?</span>
                                <span>{str}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-4 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-400">
                            <AlertTriangle className="h-4 w-4 text-amber-600" />
                            Known Limits & Engineering Constraints
                          </div>
                          <ul className="space-y-1.5 text-xs text-muted-foreground">
                            {machine.limits.map((lim, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-amber-500 font-bold">?</span>
                                <span>{lim}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* MAKERS & SUITABLE FABRICS */}
                      <div className="flex flex-col sm:flex-row gap-4 pt-2 text-xs">
                        <div className="flex-1 space-y-1.5">
                          <div className="font-semibold text-foreground">Known Manufacturers:</div>
                          <div className="flex flex-wrap gap-1.5">
                            {machine.makers.map((maker) => (
                              <span
                                key={maker}
                                className="bg-background border border-border px-2 py-0.5 rounded-md text-muted-foreground font-medium"
                              >
                                {maker}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex-1 space-y-1.5">
                          <div className="font-semibold text-foreground">Target Fabric Types:</div>
                          <div className="flex flex-wrap gap-1.5">
                            {machine.fabrics.map((fab) => (
                              <span
                                key={fab}
                                className="bg-primary/5 text-primary border border-primary/20 px-2 py-0.5 rounded-md font-medium"
                              >
                                {FABRIC_LABELS[fab].split("?")[0].trim()}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Section>
    </div>
  );
}
