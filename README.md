# Cutwell ? Cutting Room Equipment Reference & Recommender

> Independent engineering benchmark and decision tool for cutting-room equipment in the apparel and technical textile industry.

---

## Overview

**Cutwell** is a modern, high-performance web platform that guides garment manufacturers, sample rooms, and textile engineering teams in selecting the right cutting machinery. It includes:

- **Onyx Hero & 4-Stage Workflow Breakdown**: Step-by-step engineering walkthrough of the Spread / Mark / Cut / Bundle cutting room pipeline.
- **Machine Catalogue**: 10 machine classes (Straight knife, Single-ply CNC, Automatic multi-ply CNC, CO2 Laser, Ultrasonic, Waterjet, Die press, Band knife, Round knife, End cutter/notcher) with specifications, maker lists (Eastman, Lectra, Gerber, Bullmer, Z?nd, iECHO, Hashima), and price bands.
- **9-Part Knowledge Base**: Physics of vacuum compaction, marker efficiency algorithms, blade geometries, precision tolerances, and equipment buying checklists.
- **Multi-Variable Recommender Engine**: Live scoring algorithm evaluating budget, production scale, multi-selected fabric types, ply heights, workforce size, and automation priorities.

---

## Tech Stack & Architecture

- **React 18 / 19** + **TypeScript**
- **Vite 6** for lightning-fast compilation and zero-config static exports
- **Tailwind CSS v3/v4** with OKLCH color spaces, custom tokens, and `.onyx-panel` styling
- **Lucide React** for lightweight iconography
- **Zero Proprietary Lock-in**: 100% open-source dependencies, completely freed from external proprietary platforms

---

## Quick Start (Local Development)

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/cutwell.git
   cd cutwell
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start local development server**:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.

---

## Build & Static Export

To build the production-ready static assets:

```bash
npm run build
```

This compiles all TypeScript, bundled React components, and optimized CSS into the `./dist` directory. You can preview the production build locally with:

```bash
npm run preview
```

---

## Hosting on GitHub Pages (Automated Deployment)

This repository includes a pre-configured GitHub Actions workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

### Step-by-step GitHub Pages setup:
1. Create a new repository on GitHub (e.g. `cutwell` or `username.github.io`).
2. Push this codebase to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Cutwell website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. Go to your repository on GitHub: **Settings ? Pages**.
4. Under **Build and deployment ? Source**, select **GitHub Actions**.
5. The deployment workflow will automatically trigger on every push to `main`, building and hosting your website at `https://<your-username>.github.io/<repo-name>/`.

---

## Hosting on Vercel or Cloudflare Pages

### Vercel:
- Import your GitHub repository into Vercel.
- Framework Preset: **Vite**.
- Build Command: `npm run build`.
- Output Directory: `dist`.

### Cloudflare Pages:
- Connect your GitHub repository.
- Build command: `npm run build`.
- Build output directory: `dist`.

---

## Customizing Machine Data & Recommendations

All machinery data, maker directories, and the recommendation scoring formula are located in:
[`src/lib/machines.ts`](src/lib/machines.ts)

You can easily add new machine types, update pricing ranges, or tune score weights to fit custom factory scenarios.

---

## License

MIT ? Cutwell Machinery Reference.
