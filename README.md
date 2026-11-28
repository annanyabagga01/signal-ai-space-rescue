# 🚀 SIGNAL-AI: Space Rescue

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Play%20Now-B86F52?style=for-the-badge&logo=netlify&logoColor=white)](https://annanya-exe.netlify.app/)
![React](https://img.shields.io/badge/React-19-747A52?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-352820?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-B86F52?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-747A52?style=for-the-badge&logo=tailwindcss&logoColor=white)

An interactive **2D pixel-art space exploration and rescue game** where you pilot a rescue craft through five distinct galaxies, track pulsing SOS signals, dodge tumbling asteroids, manage fuel and thruster energy, and bring stranded astronauts safely back to the Rescue Station.

### 🌐 Live Demo

**Play SIGNAL-AI: Space Rescue live here:** [https://annanya-exe.netlify.app/](https://annanya-exe.netlify.app/)

---

## 🌌 Game Overview

In **SIGNAL-AI: Space Rescue**, deep-space explorers have been scattered across five perilous star sectors. Armed with a nimble rescue spacecraft and an SOS sonar array, your goal is to explore each scrolling sector, follow directional SOS beacon arrows to locate stranded astronauts, collect drifting stars, fuel canisters, and energy orbs along the way, and dock safely at the **Rescue Station** once every explorer is aboard.

Designed with a warm, earthy 16-bit pixel-art aesthetic and smooth 60 FPS Canvas gameplay, the game works seamlessly across both desktop keyboards and Android mobile touchscreens.

---

## ✨ Features

- **Spaceship Exploration:** Smooth 360° thruster flight across scrolling space sectors featuring animated planets, parallax starfields, nebulae, and Rescue Stations.
- **Astronaut Rescue Missions:** Track stranded crew members emitting expanding SOS radio waves and beam them aboard with your tractor range.
- **Asteroid Dodging:** Navigate around rotating, drifting pixel-art asteroids with circle collision physics, hull damage feedback, brief invulnerability frames, and screen shake.
- **Fuel & Energy Collection:** Gather fuel cells to sustain flight, energy orbs to recharge boost and repair hull integrity, and collectible golden stars for higher scores.
- **SOS Signal Tracking:** Real-time off-screen edge indicators guide you toward unrescued astronauts (`SOS`) and highlight the docking beacon (`BASE`) once everyone is aboard, plus an on-demand sonar ping.
- **Multiple Missions & Unlockable Galaxies:** Progress through 5 handcrafted missions with gradually increasing difficulty and local progress saving (`localStorage`).
- **Mobile-Friendly Touch Controls:** Extra-large, rounded, comfortably spaced multi-touch controls placed in a dedicated dock below the canvas so thumbs never obscure gameplay.
- **Responsive Gameplay & Audio:** Adapts smoothly to mobile and desktop screens, complete with Pause/Restart screens and synthesized Web Audio API sound effects with a quick Mute toggle.

### 🪐 Missions & Galaxies

| Mission | Sector Name | Galaxy | Difficulty | Rescue Targets | Collectible Stars |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **M-01** | Amber Orbit | Terracotta Nebula | Beginner | 2 Astronauts | 7 Stars |
| **M-02** | Emerald Drift | Olive Asteroid Belt | Easy | 3 Astronauts | 9 Stars |
| **M-03** | Solar Dust Sea | Ochre Expanse | Moderate | 3 Astronauts | 10 Stars |
| **M-04** | Twilight Horizon | Amethyst Rift | Challenging | 4 Astronauts | 12 Stars |
| **M-05** | Crown of Stars | Golden Galaxy Core | Master | 5 Astronauts | 14 Stars |

---

## 🕹️ Gameplay Instructions

1. **Select a Mission:** Start with **M-01 (Amber Orbit)** and tap **Launch Mission** (completing each mission unlocks the next galaxy).
2. **Follow SOS Signals:** Watch for amber **SOS** arrows along the viewport edges and tap **RESCUE** (`E`) anytime to send a sonar pulse.
3. **Rescue Stranded Astronauts:** Fly close to each waving astronaut until the olive tractor ring appears, then press **RESCUE** (`E`)—or fly directly up to their pod—to bring them aboard.
4. **Manage Ship Resources:** Pick up **Fuel Cells** (terracotta canisters) to keep engines powered, **Energy Orbs** (olive crystals) to recharge boost and restore hull health, and **Golden Stars** for bonus rewards.
5. **Avoid Asteroids:** Steer around tumbling asteroids; taking hits lowers your **Hull %** and breaching 0% ends the run.
6. **Return to Base:** Once all astronauts are rescued, follow the olive **BASE** indicator back to the Rescue Station and dock inside its glowing ring to clear the mission.

---

## 🎮 Controls

### Desktop Keyboard Controls

| Key | Action |
| :--- | :--- |
| `W` `A` `S` `D` or `↑` `←` `↓` `→` | Move spaceship in any direction |
| `Space` (Hold) | Activate thruster **Boost** |
| `E` | **Rescue** nearby astronaut, **Dock** at base, or emit an SOS sonar ping |
| `Esc` | **Pause** / Resume flight |

### Mobile & Android Touch Controls

All touch controls live in a dedicated dock below the game screen and support **simultaneous multi-touch** (for example, holding `LEFT` + `UP` + `BOOST` at the same time):

| Button | Position | Action |
| :--- | :--- | :--- |
| **UP / DOWN / LEFT / RIGHT** | Bottom-left pad | Smooth directional spaceship flight |
| **RESCUE** (`DOCK BASE`) | Bottom-right (top) | Rescue nearby astronauts, dock at the Rescue Station, or fire an SOS ping |
| **BOOST** | Bottom-right (bottom) | Hold for high-speed thruster boost |

---

## 🛠️ Technology Stack

- **Frontend Framework:** React 19 & TypeScript
- **Game Rendering & Loop:** HTML5 Canvas 2D API with `requestAnimationFrame`
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Build Tool:** Vite 8
- **Icons & Animations:** `lucide-react` & `motion`
- **Audio:** Procedural 16-bit Web Audio API synthesizer (`src/utils/soundFx.ts` & `src/components/worlds/signalSpaceRescueData.ts`)
- **State & Persistence:** React Hooks + Browser `localStorage`

---

## ⚙️ Installation & Local Setup

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (comes bundled with Node.js)

### Clone & Install

```bash
# 1. Clone the repository
git clone https://github.com/annanyabagga01/signal-ai-space-rescue.git

# 2. Navigate into the project directory
cd signal-ai-space-rescue

# 3. Install dependencies
npm install
```

### Project Structure (Game Highlights)

```text
signal-ai-space-rescue/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── utils/
    │   └── soundFx.ts
    └── components/
        └── worlds/
            ├── World09SignalAI.tsx         # Core SIGNAL-AI: Space Rescue game & touch controls
            └── signalSpaceRescueData.ts    # 5 missions, galaxy palettes, local save & space SFX
```

---

## ▶️ Running the Project Locally

Start the local development server (configured to run on port `3000`):

```bash
npm run dev
```

Then open your browser and visit:

```text
http://localhost:3000
```

### Additional Scripts

```bash
# Type-check with TypeScript
npm run lint

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 📸 Screenshots

> _Add your gameplay screenshots to `docs/screenshots/` and update the image paths below._

| Mission Briefing & Galaxy Select | Active Space Rescue Gameplay |
| :---: | :---: |
| `![Mission Briefing](./docs/screenshots/mission-briefing.png)`<br/>*(Placeholder — 5-galaxy selector & mission launch screen)* | `![Active Gameplay](./docs/screenshots/gameplay.png)`<br/>*(Placeholder — spaceship exploration, SOS signals & asteroid field)* |

| Mobile Android Touch Controls | Mission Complete Screen |
| :---: | :---: |
| `![Mobile Touch Controls](./docs/screenshots/mobile-controls.png)`<br/>*(Placeholder — large bottom-docked multi-touch controls)* | `![Mission Complete](./docs/screenshots/mission-complete.png)`<br/>*(Placeholder — rescued astronauts & star rewards summary)* |

---

## 🔭 Future Improvements

- Add ship upgrades (larger fuel tanks, faster boost recharge, reinforced hull shields) purchasable with collected stars.
- Introduce environmental space hazards such as solar flares, wormhole portals, and gravity wells in deeper galaxies.
- Add timed speedrun medals (Bronze, Silver, Gold) and per-mission best time tracking.
- Include optional background ambient space synth tracks alongside existing sound effects.
- Expand with an endless survival rescue mode after clearing **M-05: Crown of Stars**.

---

## 👩‍💻 Author

**Annanya Bagga**

- **GitHub:** [https://github.com/annanyabagga01](https://github.com/annanyabagga01)
- **LinkedIn:** [https://linkedin.com/in/annanyabagga24](https://linkedin.com/in/annanyabagga24)
- **Live Portfolio & Demo:** [https://annanya-exe.netlify.app/](https://annanya-exe.netlify.app/)

---

## 🙏 Acknowledgements

- Built with [React](https://react.dev/), [Vite](https://vite.dev/), [TypeScript](https://www.typescriptlang.org/), and [Tailwind CSS](https://tailwindcss.com/).
- Crisp interface icons powered by [Lucide Icons](https://lucide.dev/).
- Retro pixel and display typography via Google Fonts (`Silkscreen`, `Outfit`, and `Plus Jakarta Sans`).
- Synthesized sound effects powered natively by the browser **Web Audio API**.
