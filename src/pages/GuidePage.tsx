import { Section } from "@/components/ui/primitives";
import {
  BookOpen,
  Layers,
  Gauge,
  Cpu,
  Compass,
  AlertTriangle,
  Wrench,
  DollarSign,
  CheckSquare,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export function GuidePage({
  onNavigate,
}: {
  onNavigate: (tab: string) => void;
}) {
  const topics = [
    {
      id: "topic-1",
      number: "01",
      icon: Layers,
      title: "Lay Height & Compression Physics",
      summary:
        "How atmospheric vacuum pressure consolidates compressible textile stacks and prevents top-to-bottom ply variance.",
      content: [
        "In multi-ply cutting, fabric plies contain up to 70% trapped air. Without compression, a 100-ply stack of cotton jersey might measure 180 mm uncompressed, leading to severe blade deflection and bottom-ply enlargement.",
        "Industrial CNC cutters employ high-volume turbine vacuum pumps (15?25 kW) pulling negative pressures of 250?400 mbar through a bristle bed. A polyethylene airtight overlay film covers the lay, causing atmospheric pressure to compress the stack down to 50?90 mm of solid density.",
        "Rule of thumb: Always evaluate machine capability based on *compressed height in millimetres* rather than raw uncompressed ply count.",
      ],
    },
    {
      id: "topic-2",
      number: "02",
      icon: Compass,
      title: "Marker Efficiency & Fabric Utilization",
      summary:
        "Maximizing fabric yield through automated nesting algorithms, grainline constraints, and buffer optimization.",
      content: [
        "Fabric typically accounts for 50% to 70% of the total manufacturing cost of a garment. An increase of just 1.5% in marker efficiency translates to tens of thousands of dollars in annual savings.",
        "Modern CAD nesting engines (e.g. Lectra Diamino, Gerber AccuMark, Gemini CAD) simulate tens of thousands of geometric permutations within minutes, observing rotation limits, one-way nap rules, and stripe/plaid match points.",
        "Automated CNC cutters allow zero-buffer nesting (parts touching edge-to-edge), whereas manual straight knife cutting requires a 3 mm to 5 mm safety margin between pieces.",
      ],
    },
    {
      id: "topic-3",
      number: "03",
      icon: Gauge,
      title: "Blade Selection & Sharpening Profiles",
      summary:
        "Matching blade geometry, bevel angles, and sharpening abrasive grit to specific textile structures.",
      content: [
        "Straight reciprocating blades are available in straight-edge (general wovens), wavy-edge (synthetics and low-melting plastics to reduce frictional heat), and serrated/saw-tooth (hard technical aramids and vinyls).",
        "Automated CNC blades utilize dual-wheel diamond or ceramic grinders that automatically engage every N meters of cut path. Keeping a razor 14??18? double bevel prevents blade deflection on tight radii.",
        "For abrasive materials like Cordura or fiberglass, carbide-tipped or DLC (Diamond-Like Carbon) coated blades extend replacement cycles by up to 400%.",
      ],
    },
    {
      id: "topic-4",
      number: "04",
      icon: Cpu,
      title: "Precision Tolerances & Ply Distortion",
      summary:
        "Understanding knife deflection dynamics, bottom-ply drag, and real-time blade angle compensation.",
      content: [
        "As a reciprocating knife enters a curve at high velocity (up to 60 m/min), lateral cutting resistance pushes the blade tip outward, causing the bottom plies to be cut larger or smaller than the top CAD geometry.",
        "High-end CNC cutters feature real-time electronic blade flex sensors and C-axis torque feedback. The controller dynamically tilts and steers the blade base to maintain a true vertical line throughout tight corners.",
        "Target tolerances: Premium apparel requires ?0.8 mm piece-to-piece repeat accuracy; technical aerospace preforms demand ?0.3 mm.",
      ],
    },
    {
      id: "topic-5",
      number: "05",
      icon: BookOpen,
      title: "Fabric Behaviour & Material Categorization",
      summary:
        "Thermal, mechanical, and elastic behavior of light wovens, knits, denim, leather, and technical synthetics.",
      content: [
        "Thermoplastic synthetics (Polyester, Nylon 6,6): Vulnerable to edge fusion under reciprocating friction. Benefit from laser cutting (which creates a clean sealed edge) or chilled air blade cooling jets.",
        "Knits & Spandex/Elastane: High recovery elasticity. Spreading must be completely tensionless on carousel feed cradles with optical loop sensors; otherwise cut panels shrink after relaxation.",
        "Leather & Hide: Non-homogeneous with natural flaws, thickness variations, and directional stretch lines. Requires digital single-ply optical scanning and nesting cameras rather than multi-ply stacking.",
      ],
    },
    {
      id: "topic-6",
      number: "06",
      icon: AlertTriangle,
      title: "Safety Systems & Operator Ergonomics",
      summary:
        "Mandatory protective gear, laser interlocks, emergency kick bars, and acoustic noise enclosures.",
      content: [
        "Manual straight and band knife operations strictly require stainless steel chainmail gloves on the guide hand and certified cut-resistant arm guards.",
        "Laser cutting enclosures must comply with Class 1 laser safety standards with optical interlocks on access hatches and active CO2/fiber exhaust scrubbers to remove hazardous volatile organic compounds (VOCs).",
        "High-capacity vacuum pumps generate sound pressure levels exceeding 82 dBA; modern cutting rooms house vacuum pumps in sound-insulated acoustic booths or plant rooms.",
      ],
    },
    {
      id: "topic-7",
      number: "07",
      icon: Wrench,
      title: "Preventative Maintenance & Consumables",
      summary:
        "Bristle bed life cycles, vacuum seal replacements, grind stone dressing, and oil mist lubrication.",
      content: [
        "Bristle blocks: The cutter head plunges into a nylon/polypropylene bristle bed. Blocks under heavy turn paths wear down and must be rotated quarterly and shaved flat with an auto-dressing tool.",
        "Sharpening stones: Diamond grinding belts or stones have finite lives (approx. 200?500 operational hours) and require regular calibration to avoid uneven blade bevels.",
        "Daily maintenance checklist: Blow out lint from reciprocating guides, inspect suction filter baskets, and lubricate eccentric bearings.",
      ],
    },
    {
      id: "topic-8",
      number: "08",
      icon: DollarSign,
      title: "Cost per Garment Cut Analysis (ROI Calculations)",
      summary:
        "Calculating equipment amortization, electricity costs, operator wages, and fabric yield savings.",
      content: [
        "Equation: Cost per cut garment = (Equipment Depreciation + Power + Consumables + Labor) / Total Units Cut - Fabric Savings.",
        "Example: A factory cutting 80,000 shirts/month upgrading from straight knife to automated multi-ply CNC typically saves 1.8% fabric ($28,000/month) and reduces 4 cutting operators, delivering full capital payback in 11 to 18 months.",
      ],
    },
    {
      id: "topic-9",
      number: "09",
      icon: CheckSquare,
      title: "Cutting Room Equipment Buying Checklist",
      summary:
        "Facility readiness: 3-phase power, slab flatness, pneumatic CFM, and software integration.",
      content: [
        "1. Power: 3-phase 380V?480V 32A dedicated drop with surge suppression for vacuum turbines.",
        "2. Compressed Air: Dry, oil-free air at 6?8 bar (85?115 PSI) for pneumatic knife guides and drills.",
        "3. Floor Loading & Flatness: Foundation capable of supporting 4,500 kg static load with under 2 mm deflection over 10 meters.",
        "4. Software Compatibility: Ensure the CNC accepts ISO standard RS-274D / G-code and standard ASTM / DXF-AAMA / PLT CAD cut files.",
      ],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* HEADER */}
      <section className="bg-surface border-b border-border/80 px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <BookOpen className="h-4 w-4" />
            ENGINEERING KNOWLEDGE BASE
          </div>
          <h1 className="headline-lg text-foreground">Cutting Room Reference Guide</h1>
          <p className="lede max-w-2xl text-muted-foreground">
            A 9-part technical handbook on textile cutting mechanics, vacuum physics, tooling
            selection, and unit economics for factory engineers.
          </p>
        </div>
      </section>

      {/* TOPICS LIST */}
      <Section className="py-12">
        <div className="space-y-12">
          {topics.map((topic) => {
            const Icon = topic.icon;
            return (
              <article
                key={topic.id}
                id={topic.id}
                className="bg-background rounded-3xl p-6 sm:p-8 border border-border shadow-sm space-y-5 scroll-mt-20 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-primary">
                        CHAPTER {topic.number}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                        {topic.title}
                      </h2>
                    </div>
                  </div>
                </div>

                <p className="text-sm font-semibold text-foreground/90 bg-surface/60 p-3.5 rounded-xl border border-border/60">
                  {topic.summary}
                </p>

                <div className="space-y-3 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {topic.content.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            );
          })}

          {/* BOTTOM CTA */}
          <div className="bg-surface rounded-3xl p-8 border border-border text-center space-y-4">
            <h3 className="text-lg font-bold text-foreground">
              Ready to find the ideal machine for your operations?
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
              Run your parameters through our multi-variable recommender to get technical matches
              based on this engineering methodology.
            </p>
            <button
              type="button"
              onClick={() => onNavigate("enquiry")}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-sm hover:brightness-105"
            >
              <Sparkles className="h-4 w-4" />
              Launch Recommender Tool
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
}
