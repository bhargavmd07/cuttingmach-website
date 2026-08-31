export type MachineCategory =
  | "Straight knife"
  | "Round knife"
  | "Band knife"
  | "Die cutting"
  | "Single-ply CNC"
  | "Automatic multi-ply CNC"
  | "Laser"
  | "Ultrasonic"
  | "Waterjet"
  | "End cutter / notcher";

export type Scale = "sample" | "boutique" | "sme" | "industrial" | "mega";

export type FabricGroup =
  | "woven-light"
  | "woven-heavy"
  | "knit-stretch"
  | "denim"
  | "leather"
  | "technical"
  | "composite";

export interface Machine {
  id: string;
  name: string;
  category: MachineCategory;
  makers: string[];
  priceMin: number;
  priceMax: number;
  plyMax: number;
  compressedHeightMm?: number;
  throughput: string;
  operators: string;
  power: string;
  footprint: string;
  fabrics: FabricGroup[];
  scales: Scale[];
  strengths: string[];
  limits: string[];
  summary: string;
}

export const MACHINES: Machine[] = [
  {
    id: "straight-knife",
    name: "Vertical Straight Knife Cutter",
    category: "Straight knife",
    makers: ["Eastman", "KM (Kaijieli)", "Suprena", "Bullmer (hand tools)", "Blue Streak II"],
    priceMin: 350,
    priceMax: 1800,
    plyMax: 120,
    compressedHeightMm: 200,
    throughput: "Operator-paced, ~1 lay of 60-120 plies per shift",
    operators: "1 skilled cutter per machine",
    power: "550 W - 1.2 kW single phase",
    footprint: "Portable, needs a spreading table of 6-20 m",
    fabrics: ["woven-light", "woven-heavy", "denim", "knit-stretch"],
    scales: ["boutique", "sme", "industrial"],
    strengths: [
      "Lowest cost per cutting station",
      "Handles tall lays up to 8 in / 200 mm",
      "Blade heights 4-13 in with wave, straight or serrated edges",
    ],
    limits: [
      "Accuracy depends entirely on operator skill",
      "Difficult on tight internal curves and small notches",
      "No digital marker traceability",
    ],
    summary:
      "The workhorse of the cutting room. A reciprocating vertical blade on a base plate that the operator walks through the marker.",
  },
  {
    id: "round-knife",
    name: "Round Knife (Rotary) Cutter",
    category: "Round knife",
    makers: ["Eastman Chickadee", "KM", "Suprena", "Rasor"],
    priceMin: 200,
    priceMax: 900,
    plyMax: 20,
    compressedHeightMm: 40,
    throughput: "Fast on straight blocks and single-size cutting",
    operators: "1 operator",
    power: "180-400 W",
    footprint: "Handheld",
    fabrics: ["woven-light", "knit-stretch"],
    scales: ["sample", "boutique", "sme"],
    strengths: [
      "Very fast on straight lines",
      "Cheap consumables",
      "Ideal for block cutting before band-knife work",
    ],
    limits: [
      "Low ply capacity",
      "Poor on curves",
      "Blade wanders on slippery knits",
    ],
    summary:
      "A circular blade for low lays, block cutting and slitting. Usually the second tool in a manual cutting room.",
  },
  {
    id: "band-knife",
    name: "Band Knife Cutting Machine",
    category: "Band knife",
    makers: ["Eastman", "Hashima", "Rexel", "Bullmer"],
    priceMin: 1500,
    priceMax: 9000,
    plyMax: 100,
    compressedHeightMm: 250,
    throughput: "High precision on blocks fed by hand",
    operators: "1-2 operators",
    power: "0.75-2.2 kW three phase",
    footprint: "Fixed floor unit, 1.5 x 2 m",
    fabrics: ["woven-light", "woven-heavy", "denim", "leather"],
    scales: ["sme", "industrial"],
    strengths: [
      "Best manual accuracy for small parts, collars, cuffs, pockets",
      "Continuous blade with grinder gives clean edges",
      "Excellent for leather and thick lays",
    ],
    limits: [
      "Work must be brought to the machine",
      "Not suited to full markers",
      "Needs trained operator",
    ],
    summary:
      "A continuous vertical blade running through a fixed table. Blocks cut on a straight knife are trimmed to final shape here.",
  },
  {
    id: "end-cutter",
    name: "End Cutter & Notcher Set",
    category: "End cutter / notcher",
    makers: ["Eastman", "KM", "Hashima"],
    priceMin: 150,
    priceMax: 1200,
    plyMax: 100,
    throughput: "Support equipment",
    operators: "Shared",
    power: "150-400 W",
    footprint: "Rail-mounted / handheld",
    fabrics: ["woven-light", "woven-heavy", "denim", "knit-stretch"],
    scales: ["boutique", "sme", "industrial", "mega"],
    strengths: [
      "Square lay ends",
      "Hot and cold notchers for match points",
      "Drills for dart and pocket marks",
    ],
    limits: ["Not a primary cutter"],
    summary:
      "Ancillary tools every cutting room needs: end cutters to square the lay, notchers and drills for marks.",
  },
  {
    id: "die-cutting",
    name: "Clicker / Die Cutting Press",
    category: "Die cutting",
    makers: ["Atom", "Elitron", "USM", "Hashima"],
    priceMin: 6000,
    priceMax: 45000,
    plyMax: 60,
    throughput: "Very high on repeat parts, 200-800 strokes/hour",
    operators: "1 operator",
    power: "2-7 kW",
    footprint: "2 x 1.5 m press bed",
    fabrics: ["woven-heavy", "leather", "technical", "composite"],
    scales: ["sme", "industrial", "mega"],
    strengths: [
      "Unbeatable repeatability on fixed styles",
      "Perfect for interlinings, labels, straps, footwear parts",
    ],
    limits: [
      "Steel-rule die cost per shape",
      "No style flexibility",
      "Not for fashion with frequent changes",
    ],
    summary:
      "A hydraulic press pushes steel-rule dies through stacked material. Ideal where the same shape repeats for years.",
  },
  {
    id: "single-ply-cnc",
    name: "Single-Ply Digital Cutting Table",
    category: "Single-ply CNC",
    makers: ["Z?nd", "iECHO", "Gerber Atria", "Morgan Tecnica", "Summa"],
    priceMin: 25000,
    priceMax: 120000,
    plyMax: 3,
    compressedHeightMm: 5,
    throughput: "Up to 60 m/min head speed; 1 marker at a time",
    operators: "1 operator, low skill",
    power: "3-8 kW plus vacuum",
    footprint: "1.6 x 3.2 m conveyor table",
    fabrics: ["woven-light", "woven-heavy", "knit-stretch", "leather", "technical"],
    scales: ["sample", "boutique", "sme"],
    strengths: [
      "Perfect for made-to-measure, digital print, sampling",
      "Camera/projection registration for printed panels",
      "Interchangeable tools: drag knife, rotary, punch, pen, crease",
    ],
    limits: [
      "One or two plies only",
      "Not economical for bulk repeat orders",
    ],
    summary:
      "A vacuum conveyor table with a tool head that cuts one ply at a time with near-perfect accuracy.",
  },
  {
    id: "auto-multi-ply",
    name: "Automatic Multi-Ply CNC Cutter",
    category: "Automatic multi-ply CNC",
    makers: [
      "Gerber (Lectra) Paragon",
      "Lectra Vector",
      "Bullmer Premiumcut",
      "Morgan Tecnica M-Cut",
      "iECHO",
      "Takatori",
      "Yin",
      "Richpeace",
    ],
    priceMin: 80000,
    priceMax: 400000,
    plyMax: 250,
    compressedHeightMm: 90,
    throughput: "40-120 m of marker per hour depending on height",
    operators: "1 operator + 1-2 spreaders",
    power: "10-25 kW incl. vacuum pump",
    footprint: "Cutting zone 1.8-2.4 m wide, 8-14 m total line",
    fabrics: ["woven-light", "woven-heavy", "denim", "knit-stretch", "technical"],
    scales: ["industrial", "mega"],
    strengths: [
      "Highest bulk output with 1-2 mm accuracy",
      "Vacuum compression with bristle bed and auto blade sharpening",
      "Direct CAD marker link, labelling and bundle traceability",
    ],
    limits: [
      "Large capital outlay",
      "Needs conditioned room, three-phase power and service contract",
    ],
    summary:
      "The reference machine for bulk apparel. Vacuum-compressed lays up to 90 mm are cut automatically from the CAD marker.",
  },
  {
    id: "laser",
    name: "CO2 Laser Cutting System",
    category: "Laser",
    makers: ["Golden Laser", "Bodor", "Trotec", "Han's Laser", "Gerber (engraving)"],
    priceMin: 12000,
    priceMax: 90000,
    plyMax: 2,
    throughput: "Very fast on synthetics, contour speed 100-500 mm/s",
    operators: "1 operator",
    power: "4-12 kW incl. chiller and extraction",
    footprint: "1.6 x 3 m plus fume extraction",
    fabrics: ["woven-light", "knit-stretch", "technical"],
    scales: ["sample", "boutique", "sme", "industrial"],
    strengths: [
      "Sealed edges on polyester and nylon, no fraying",
      "Zero blade cost, engraving and perforation in one pass",
      "Ideal for sportswear, sublimated panels, appliqu?",
    ],
    limits: [
      "Scorch marks and yellowing on cotton and light naturals",
      "Cannot cut PVC safely, needs strong extraction",
      "Single ply only",
    ],
    summary:
      "A focused CO2 beam vaporises the fabric, sealing synthetic edges. The standard for sublimated sportswear cutting.",
  },
  {
    id: "ultrasonic",
    name: "Ultrasonic Cutting & Sealing Machine",
    category: "Ultrasonic",
    makers: ["Sonobond", "Dukane", "Sonotronic", "Cheersonic"],
    priceMin: 8000,
    priceMax: 60000,
    plyMax: 4,
    throughput: "Continuous slitting up to 30 m/min",
    operators: "1 operator",
    power: "1-4 kW",
    footprint: "Bench or inline unit",
    fabrics: ["knit-stretch", "technical", "woven-light"],
    scales: ["sme", "industrial", "mega"],
    strengths: [
      "Cuts and seals synthetic edges in one action",
      "Perfect for elastic tape, ribbon, lingerie, medical PPE",
    ],
    limits: [
      "Only works on thermoplastic fibres",
      "Narrow-width and trim focused",
    ],
    summary:
      "A vibrating blade at 20-40 kHz melts and cuts synthetic material at once ? the go-to for trims and seamless edges.",
  },
  {
    id: "waterjet",
    name: "Abrasive-Free Waterjet Cutter",
    category: "Waterjet",
    makers: ["Flow", "Omax", "Jetcutter"],
    priceMin: 90000,
    priceMax: 300000,
    plyMax: 40,
    throughput: "Moderate; strong on thick technical stacks",
    operators: "1-2 operators",
    power: "20-45 kW",
    footprint: "Large, needs water treatment",
    fabrics: ["technical", "composite", "leather"],
    scales: ["industrial", "mega"],
    strengths: [
      "No heat-affected zone",
      "Cuts aramid, carbon, felt, thick composites",
    ],
    limits: [
      "Wet process unsuitable for most apparel",
      "High running cost and utilities",
    ],
    summary:
      "A 4000 bar water stream cuts without heat. Used for airbags, technical textiles and composite preforms rather than garments.",
  },
];

export const FABRIC_LABELS: Record<FabricGroup, string> = {
  "woven-light": "Light wovens ? cotton shirting, viscose, silk",
  "woven-heavy": "Heavy wovens ? canvas, suiting, upholstery",
  "knit-stretch": "Knits & stretch ? jersey, rib, elastane blends",
  denim: "Denim & twill",
  leather: "Leather, suede & synthetic leather",
  technical: "Technical & performance synthetics",
  composite: "Composites, aramid, industrial felt",
};

export const SCALE_LABELS: Record<Scale, string> = {
  sample: "Sampling / studio ? under 200 pieces per month",
  boutique: "Boutique label ? 200-2,000 pieces per month",
  sme: "Growing factory ? 2,000-20,000 pieces per month",
  industrial: "Industrial ? 20,000-150,000 pieces per month",
  mega: "Mega-factory ? 150,000+ pieces per month",
};

export interface EnquiryInput {
  budget: number;
  scale: Scale;
  fabrics: FabricGroup[];
  plyTarget: number;
  workforce: number;
  automation: "manual" | "semi" | "full";
  priority: "cost" | "accuracy" | "speed" | "flexibility";
}

export interface Recommendation {
  machine: Machine;
  score: number;
  reasons: string[];
  cautions: string[];
}

export function scaleName(scale: Scale) {
  return SCALE_LABELS[scale].split("?")[0]?.trim() ?? SCALE_LABELS[scale];
}

export function fabricName(fabric: FabricGroup) {
  return FABRIC_LABELS[fabric].split("?")[0]?.trim() ?? FABRIC_LABELS[fabric];
}

export function recommend(input: EnquiryInput): Recommendation[] {
  return MACHINES.map((machine) => {
    const reasons: string[] = [];
    const cautions: string[] = [];
    let score = 40;

    // Budget
    if (input.budget >= machine.priceMax) {
      score += 22;
      reasons.push("Comfortably inside your budget, leaving room for tables and spreaders");
    } else if (input.budget >= machine.priceMin) {
      score += 16;
      reasons.push("Available within your budget in entry to mid configuration");
    } else if (input.budget >= machine.priceMin * 0.7) {
      score -= 6;
      cautions.push("Slightly above budget ? consider a used or refurbished unit");
    } else {
      score -= 34;
      cautions.push("Well above the budget you entered");
    }

    // Scale
    if (machine.scales.includes(input.scale)) {
      score += 20;
      reasons.push(`Commonly deployed at ${scaleName(input.scale).toLowerCase()} scale`);
    } else {
      score -= 14;
      cautions.push("Not a typical fit for your production volume");
    }

    // Fabrics
    const matched = input.fabrics.filter((f) => machine.fabrics.includes(f));
    if (input.fabrics.length) {
      const ratio = matched.length / input.fabrics.length;
      score += Math.round(ratio * 22);
      if (ratio === 1) reasons.push("Rated for every fabric group you selected");
      else if (ratio > 0)
        reasons.push(`Suitable for ${matched.length} of your ${input.fabrics.length} fabric groups`);
      else cautions.push("Not recommended for the fabrics you selected");

      if (
        machine.category === "Laser" &&
        (input.fabrics.includes("woven-light") || input.fabrics.includes("denim"))
      ) {
        cautions.push("Laser can scorch cotton and natural fibres ? test before committing");
      }
    }

    // Ply
    if (machine.plyMax >= input.plyTarget) {
      score += 16;
      reasons.push(`Handles your target of ${input.plyTarget} plies (rated to ${machine.plyMax})`);
    } else {
      score -= 20 + Math.min(20, input.plyTarget - machine.plyMax);
      cautions.push(`Rated to only ${machine.plyMax} plies against your target of ${input.plyTarget}`);
    }

    // Automation
    const auto: Record<EnquiryInput["automation"], MachineCategory[]> = {
      manual: ["Straight knife", "Round knife", "Band knife", "End cutter / notcher"],
      semi: ["Band knife", "Die cutting", "Single-ply CNC", "Ultrasonic", "Laser"],
      full: ["Automatic multi-ply CNC", "Single-ply CNC", "Laser", "Waterjet", "Die cutting"],
    };
    if (auto[input.automation].includes(machine.category)) {
      score += 14;
      reasons.push("Matches the level of automation you want");
    }

    // Workforce
    if (input.workforce < 8 && machine.category === "Automatic multi-ply CNC") {
      score -= 10;
      cautions.push(
        "A small team rarely keeps a multi-ply line loaded ? spreading becomes the bottleneck"
      );
    }
    if (input.workforce > 40 && machine.category === "Straight knife") {
      reasons.push("Cheap enough to run several stations across a large cutting team");
      score += 4;
    }

    // Priority
    const priorityBoost: Record<EnquiryInput["priority"], MachineCategory[]> = {
      cost: ["Straight knife", "Round knife", "End cutter / notcher"],
      accuracy: ["Single-ply CNC", "Automatic multi-ply CNC", "Band knife", "Laser"],
      speed: ["Automatic multi-ply CNC", "Die cutting", "Laser", "Ultrasonic"],
      flexibility: ["Single-ply CNC", "Straight knife", "Laser"],
    };
    if (priorityBoost[input.priority].includes(machine.category)) {
      score += 12;
      reasons.push(`Strong on your top priority: ${input.priority}`);
    }

    return {
      machine,
      score: Math.max(0, Math.min(100, score)),
      reasons,
      cautions: cautions.concat(machine.limits.slice(0, 1)),
    };
  }).sort((a, b) => b.score - a.score);
}

export function formatUsd(value: number) {
  return value >= 1000 ? `$${Math.round(value / 1000)}k` : `$${value}`;
}
