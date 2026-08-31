import { useState } from "react";
import { Scissors, Menu, X, ArrowRight, BookOpen, Layers, Sparkles } from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon?: any;
}

const NAV: NavItem[] = [
  { id: "overview", label: "Overview" },
  { id: "machines", label: "Machines", icon: Layers },
  { id: "guide", label: "Knowledge", icon: BookOpen },
  { id: "enquiry", label: "Find yours", icon: Sparkles },
];

export function SiteHeader({
  activeTab,
  onNavigate,
}: {
  activeTab: string;
  onNavigate: (tab: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const handleNav = (tabId: string) => {
    onNavigate(tabId);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 text-[13px]">
        <button
          type="button"
          onClick={() => handleNav("overview")}
          className="flex items-center gap-2.5 font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85"
        >
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-onyx text-onyx-foreground shadow-sm">
            <Scissors className="h-4 w-4" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[16px] font-bold tracking-tight text-foreground">Cutwell</span>
            <span className="hidden sm:inline-block rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-muted-foreground border border-border">
              Cutting Room Guide
            </span>
          </div>
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {NAV.map((item) => {
            const isActive = activeTab === item.id;
            const isCta = item.id === "enquiry";
            return isCta ? (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="ml-3 flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[13px] font-semibold text-primary-foreground shadow-sm transition-all hover:brightness-105 active:scale-98"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`rounded-full px-3.5 py-1.5 font-medium transition-colors ${
                  isActive
                    ? "bg-surface text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="p-1.5 text-foreground sm:hidden rounded-lg hover:bg-surface"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-5 py-4 sm:hidden animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col gap-1.5">
            {NAV.map((item) => {
              const isActive = activeTab === item.id;
              const isCta = item.id === "enquiry";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    isCta
                      ? "bg-primary text-primary-foreground font-semibold"
                      : isActive
                      ? "bg-surface text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.label}
                  </span>
                  {isCta ? <ArrowRight className="h-4 w-4" /> : isActive && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter({
  onNavigate,
}: {
  onNavigate: (tab: string) => void;
}) {
  return (
    <footer className="border-t border-border bg-surface px-5 py-12 text-[12px] leading-relaxed text-muted-foreground">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="max-w-md space-y-2">
            <div className="flex items-center gap-2 text-foreground font-bold text-[14px]">
              <Scissors className="h-4 w-4 text-primary" />
              <span>Cutwell Machinery Reference</span>
            </div>
            <p>
              Cutwell is an independent engineering benchmark and decision tool for cutting-room
              equipment across garment factories, sample rooms, and technical textile plants.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.id);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-border/60 pt-6 text-[11px] text-muted-foreground/80 space-y-2">
          <p>
            Disclaimer: Specifications, compressed heights, and indicative price bands are aggregated
            from public manufacturer literature (Eastman, Lectra, Gerber, Bullmer, Z?nd, iECHO, Hashima, Sonobond)
            and are not formal commercial quotes. Always confirm details directly with authorised machinery distributors.
          </p>
          <div className="flex items-center justify-between pt-2">
            <p>? {new Date().getFullYear()} Cutwell. All trademarks belong to their respective owners.</p>
            <span className="font-mono text-[10px] text-muted-foreground">v1.0.0 ? Open Source</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
