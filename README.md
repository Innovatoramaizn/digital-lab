Digital Lab – Retro‑Style README
 _   _  ___  ___ ___  ___  ___  ___  ___  ___ 
| | | |/ _ \| __/ _ \/ _ \/ __|/ _ \/ __|/ _ \/ __|
| |_| | (_) | _| (_) / (_) /\__ \ (_) \__ \ (__|__
 \___/ \___/|_|\___/ \___/___/ \___/|___/\___/____/ 

   ⎝⎝⎝  A browser‑based 3D virtual laboratory for Nigerian students ⎠⎠⎦

   "Retro‑futuristic learning – offline, light‑weight, and built for low‑end Android phones."

Table of contents
1. Why Digital Lab?
2. Who it serves
3. MVP – Acid‑base titration
4. Roadmap
5. Tech stack
6. Getting started
7. Adding an experiment
8. Design constraints
9. Business model (summary)
10. Contributing
11. License

Why Digital Lab?
- No reagents, no risk – students can rehearse experiments on a phone or shared computer.
- Offline‑first – works after the first load, perfect for schools with unreliable internet.
- Curriculum‑aligned – experiments map to WAEC, NECO and university practical syllabi.
- Low‑end friendly – targets ~30 fps on a 2 GB RAM Android phone; total bundle < 1 MB on first load.

Who it serves
| Level | Users | Alignment | Fidelity |
|------|-------|-----------|----------|
| Secondary | SS1‑SS3 students, science teachers | WAEC / NECO practical syllabi | Guided, step‑by‑step, forgiving |
| Tertiary | 100‑300 level science & engineering students, lecturers, lab techs | University course outlines (CHM/PHY/BIO) | Open‑ended, quantitative, error‑analysis, lab‑report export |

The same simulation engine drives both levels; only the guidance, tolerances and assessment change.

MVP – Acid‑base titration
- Low‑poly 3D bench, burette & conical flask built from Three.js primitives.
- Drip control, live burette reading, indicator colour change at the endpoint (phenolphthalein → faint pink).
- Guided steps, a readings table, and a short quiz with a score.
- Installable PWA that works offline after the initial cache.

Out of scope for the MVP: accounts, other experiments, teacher dashboard, payments.

Roadmap
1. **MVP** – titration, secondary level, offline PWA.
2. **Experiment pack 1** – Ohm’s law, simple pendulum, density, flame tests, osmosis.
3. **Tertiary mode** – open‑ended parameters, error analysis, CSV export, lab‑report PDF.
4. **Teacher / lecturer dashboard** – classes, assignments, scores.
5. **Sync & accounts** – cloud progress, school licences, payments.
6. **Experiment pack 2 (tertiary)** – analytical chemistry, RC circuits, microscopy, fluid mechanics.
7. **LMS integration** – Moodle (LTI) for universities.

Tech stack
| Layer | Tools |
|------|-------|
| **Client** | Vite, vanilla JavaScript (TypeScript later), Three.js |
| **UI** | Tailwind CSS 3 (utility‑first), `lucide-react` icons |
| **3‑D** | Three.js 0.186 (via react‑three‑fiber style usage) |
| **2‑D fallback** | Custom canvas vector viewport (Canvas2DLabViewport) |
| **Offline storage** | IndexedDB (primary) – fallback to localStorage |
| **Build / dev** | npm run dev (Vite HMR), npm run build → /dist, npm run preview |
| **Hosting** | Netlify, Vercel, or GitHub Pages for the static client |
| **Future backend** | Postgres‑backed API with auth, sync, licensing (phase 5) |
| **Payments (phase 5)** | Paystack or Flutterwave, mobile‑money / USSD where possible |

Getting started
```bash
# 1️⃣ Clone the repo
git clone <repo-url>
cd digital-lab

# 2️⃣ Install dependencies (bun or npm)
npm install          # or: bun install

# 3️⃣ Run the dev server (Vite HMR)
npm run dev          # → http://localhost:5173 (default)

# 4️⃣ Build for production
npm run build        # → /dist

# 5️⃣ Preview the production build locally
npm run preview      # → serves /dist

# Tip: The first load stays under ~1 MB; each experiment < 500 KB.
```

Adding an experiment
1. Create `src/experiments/<name>/` with four files:
   - `manifest.json` – declares id, title, subject, supported levels, curriculum tags, durationMinutes, assetBudgetKB, description, apparatusList, isAvailable.
   - `simulation.js` (or `.ts`) – pure logic, no rendering code.
   - `scene.js` – Three.js scene setup **or** 2‑D canvas drawing.
   - `assessment.js` – quiz questions, WAEC tips, answer handling.
2. Register – the app auto‑picks up any folder under `src/experiments/` that contains a valid manifest; no central registry edit needed.
3. Keep simulation logic free of rendering code so it can be unit‑tested and reused across levels.

Design constraints
- **Offline first** – every experiment must run with no network after the first load.
- **Light** – first‑load < 1 MB, each experiment < 500 KB.
- **Low‑end devices** – target 30 fps on a 2 GB RAM Android phone; no heavy post‑processing.
- **Accessible** – touch‑first controls, readable text sizes, and a 2‑D fallback if WebGL fails.

Business model (summary)
- School / university licenses (main revenue).
- Student exam‑prep subscriptions paid by parents.
- Sponsorship / grants for public institutions.
- Freemium hook – one free experiment to hook users; pricing to be validated in pilots.

Contributing
1. Open an issue describing the experiment or fix.
2. Branch from `main`.
3. Submit a pull request with:
   - A manifest, a unit‑tested simulation, and curriculum mapping for new experiments.
   - Bug‑fixes or UI improvements (follow the retro‑style guidelines if you want).

License
> **To be decided.**

Retro‑flavoured footnote
> "All your bases are belong to us – but only after the offline cache is warm."

Feel free to fork, experiment, and send us a pull request. The neon‑glow of the titration curve is waiting for your contribution!