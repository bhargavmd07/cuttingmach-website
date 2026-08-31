import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Pill({
  children,
  tone = "muted",
  className,
}: {
  children: ReactNode;
  tone?: "muted" | "accent" | "onyx" | "success" | "warning";
  className?: string;
}) {
  const tones = {
    muted: "bg-surface text-muted-foreground border border-border/80",
    accent: "bg-primary/10 text-primary border border-primary/20",
    onyx: "bg-onyx text-onyx-foreground",
    success: "bg-emerald-500/10 text-emerald-700 border border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-800 border border-amber-500/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium tracking-tight",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function CtaLink({
  href,
  onClick,
  children,
  variant = "solid",
  className,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "solid" | "ghost" | "onyx";
  className?: string;
}) {
  const styles = {
    solid: "bg-primary text-primary-foreground hover:opacity-90 shadow-sm",
    ghost: "border border-border text-foreground hover:bg-surface",
    onyx: "bg-onyx text-onyx-foreground hover:bg-neutral-900 border border-neutral-700 shadow-sm",
  };

  const baseClass = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[14px] font-medium transition-all cursor-pointer select-none",
    styles[variant],
    className
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={baseClass}>
        {children}
      </button>
    );
  }

  return (
    <a href={href || "#"} className={baseClass}>
      {children}
    </a>
  );
}

export function Section({
  children,
  tone = "light",
  className,
  id,
}: {
  children: ReactNode;
  tone?: "light" | "surface" | "onyx";
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "px-5 py-16 sm:py-24",
        tone === "surface" && "bg-surface",
        tone === "onyx" && "onyx-panel",
        className
      )}
    >
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}
