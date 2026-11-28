import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Compass,
  Flame,
  Fuel,
  Heart,
  Lock,
  Pause,
  Play,
  Radio,
  Rocket,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { GameSettings } from '../../types/game';
import {
  loadSpaceRescueSave,
  saveSpaceRescueSave,
  SPACE_MISSIONS,
  spaceSfx,
  type SpaceMission,
  type SpaceRescueSave,
} from './signalSpaceRescueData';

interface World09Props {
  settings: GameSettings;
  onComplete: (score: number) => void;
}

type RescuePhase = 'BRIEFING' | 'PLAYING' | 'PAUSED' | 'MISSION_COMPLETE' | 'MISSION_FAILED';
type ControlKey = 'left' | 'right' | 'up' | 'down' | 'boost' | 'rescue';

interface Astronaut {
  id: number;
  x: number;
  y: number;
  rescued: boolean;
  bobPhase: number;
  sosPhase: number;
  name: string;
}

interface Asteroid {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  angle: number;
  spin: number;
  seed: number;
}

interface PickupItem {
  id: number;
  kind: 'star' | 'fuel' | 'energy';
  x: number;
  y: number;
  collected: boolean;
  phase: number;
}

interface SpaceParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface SonarPing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface BgStar {
  x: number;
  y: number;
  size: number;
  parallax: number;
  twinkle: number;
}

interface HudState {
  health: number;
  fuel: number;
  energy: number;
  rescued: number;
  totalAstronauts: number;
  stars: number;
  totalStars: number;
  nearTarget: 'astronaut' | 'station' | null;
  statusLine: string;
}

const CANVAS_W = 680;
const CANVAS_H = 400;
const ASTRONAUT_NAMES = ['Cadet Aria', 'Dr. Kabir', 'Pilot Nova', 'Tech Rhea', 'Cmdr. Orion'];

function createMissionWorld(mission: SpaceMission) {
  const station = { x: 140, y: Math.round(mission.worldH * 0.5), radius: 50 };
  const ship = {
    x: station.x + 86,
    y: station.y,
    vx: 0,
    vy: 0,
    angle: 0,
    radius: 17,
    health: 100,
    fuel: 100,
    energy: 100,
    invulnTimer: 0,
    boosting: false,
  };

  // Deterministic spread helper avoiding station spawn area
  const usedSpots: Array<{ x: number; y: number; r: number }> = [
    { x: station.x, y: station.y, r: 170 },
  ];

  const pickOpenSpot = (margin: number, minDist: number): { x: number; y: number } => {
    for (let attempt = 0; attempt < 60; attempt++) {
      const x = margin + Math.random() * (mission.worldW - margin * 2);
      const y = margin + Math.random() * (mission.worldH - margin * 2);
      if (usedSpots.every((s) => Math.hypot(x - s.x, y - s.y) > s.r + minDist)) {
        usedSpots.push({ x, y, r: minDist });
        return { x, y };
      }
    }
    return {
      x: Math.min(mission.worldW - margin, 320 + Math.random() * (mission.worldW - 420)),
      y: margin + Math.random() * (mission.worldH - margin * 2),
    };
  };

  // Place stranded astronauts spaced nicely across the sector
  const astronauts: Astronaut[] = Array.from({ length: mission.astronautCount }, (_, idx) => {
    const pos = pickOpenSpot(95, 110);
    return {
      id: idx + 1,
      x: pos.x,
      y: pos.y,
      rescued: false,
      bobPhase: idx * 1.4,
      sosPhase: idx * 0.9,
      name: ASTRONAUT_NAMES[idx % ASTRONAUT_NAMES.length],
    };
  });

  // Place collectibles (stars, fuel cells, energy orbs)
  const pickups: PickupItem[] = [];
  let pid = 1;
  for (let i = 0; i < mission.starCount; i++) {
    const pos = pickOpenSpot(65, 42);
    pickups.push({ id: pid++, kind: 'star', x: pos.x, y: pos.y, collected: false, phase: i * 0.7 });
  }
  for (let i = 0; i < mission.fuelCount; i++) {
    const pos = pickOpenSpot(75, 50);
    pickups.push({ id: pid++, kind: 'fuel', x: pos.x, y: pos.y, collected: false, phase: i * 1.1 });
  }
  for (let i = 0; i < mission.energyCount; i++) {
    const pos = pickOpenSpot(75, 50);
    pickups.push({ id: pid++, kind: 'energy', x: pos.x, y: pos.y, collected: false, phase: i * 1.3 });
  }

  // Place drifting asteroids safely away from start station
  const asteroids: Asteroid[] = Array.from({ length: mission.asteroidCount }, (_, idx) => {
    const pos = pickOpenSpot(70, 58);
    const dir = Math.random() * Math.PI * 2;
    const speed = mission.asteroidSpeed * (0.65 + Math.random() * 0.65);
    return {
      x: pos.x,
      y: pos.y,
      vx: Math.cos(dir) * speed,
      vy: Math.sin(dir) * speed,
      radius: 17 + (idx % 3) * 6,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 1.8,
      seed: idx * 19 + 7,
    };
  });

  // Parallax twinkling starfield
  const bgStars: BgStar[] = Array.from({ length: 110 }, (_, idx) => ({
    x: Math.random() * mission.worldW,
    y: Math.random() * mission.worldH,
    size: idx % 5 === 0 ? 3 : idx % 2 === 0 ? 2 : 1.5,
    parallax: 0.25 + (idx % 4) * 0.2,
    twinkle: Math.random() * Math.PI * 2,
  }));

  return {
    station,
    ship,
    astronauts,
    pickups,
    asteroids,
    bgStars,
    particles: [] as SpaceParticle[],
    pings: [] as SonarPing[],
    camX: 0,
    camY: Math.max(0, station.y - CANVAS_H * 0.5),
    shakeTimer: 0,
    boostSfxCooldown: 0,
    time: 0,
  };
}

export function World09SignalAI({ settings, onComplete }: World09Props) {
  const [save, setSave] = useState<SpaceRescueSave>(() => loadSpaceRescueSave());
  const [missionIdx, setMissionIdx] = useState<number>(0);
  const [phase, setPhase] = useState<RescuePhase>('BRIEFING');
  const [pressedVisual, setPressedVisual] = useState<Record<ControlKey, boolean>>({
    left: false,
    right: false,
    up: false,
    down: false,
    boost: false,
    rescue: false,
  });

  const mission = SPACE_MISSIONS[missionIdx];

  const [hud, setHud] = useState<HudState>({
    health: 100,
    fuel: 100,
    energy: 100,
    rescued: 0,
    totalAstronauts: mission.astronautCount,
    stars: 0,
    totalStars: mission.starCount,
    nearTarget: null,
    statusLine: mission.objective,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef(createMissionWorld(mission));
  const phaseRef = useRef<RescuePhase>(phase);
  phaseRef.current = phase;

  const soundOn = settings.soundEnabled && !save.muted;
  const soundOnRef = useRef(soundOn);
  soundOnRef.current = soundOn;

  const portfolioCompletedRef = useRef(false);
  const controlsRef = useRef<Record<ControlKey, boolean>>({
    left: false,
    right: false,
    up: false,
    down: false,
    boost: false,
    rescue: false,
  });
  const rescueQueuedRef = useRef(false);

  const toggleMute = useCallback(() => {
    setSave((prev) => {
      const next = { ...prev, muted: !prev.muted };
      saveSpaceRescueSave(next);
      return next;
    });
  }, []);

  const startMission = useCallback((idx: number) => {
    const targetMission = SPACE_MISSIONS[idx];
    setMissionIdx(idx);
    worldRef.current = createMissionWorld(targetMission);
    controlsRef.current = {
      left: false,
      right: false,
      up: false,
      down: false,
      boost: false,
      rescue: false,
    };
    rescueQueuedRef.current = false;
    setPressedVisual({
      left: false,
      right: false,
      up: false,
      down: false,
      boost: false,
      rescue: false,
    });
    setHud({
      health: 100,
      fuel: 100,
      energy: 100,
      rescued: 0,
      totalAstronauts: targetMission.astronautCount,
      stars: 0,
      totalStars: targetMission.starCount,
      nearTarget: null,
      statusLine: targetMission.objective,
    });
    setPhase('PLAYING');
  }, []);

  const triggerRescueAction = useCallback(() => {
    rescueQueuedRef.current = true;
  }, []);

  // Multi-touch pointer bindings (supports simultaneous directional + boost + rescue holds!)
  const bindControlButton = (key: ControlKey) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture unsupported
      }
      controlsRef.current[key] = true;
      if (key === 'rescue') {
        rescueQueuedRef.current = true;
      }
      setPressedVisual((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      controlsRef.current[key] = false;
      setPressedVisual((prev) => (!prev[key] ? prev : { ...prev, [key]: false }));
    },
    onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      controlsRef.current[key] = false;
      setPressedVisual((prev) => (!prev[key] ? prev : { ...prev, [key]: false }));
    },
  });

  // Desktop keyboard controls (WASD / Arrow keys, Space boost, E interact/rescue, Escape pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        if (phaseRef.current === 'PLAYING') {
          e.preventDefault();
        }
      }
      if (k === 'arrowleft' || k === 'a') controlsRef.current.left = true;
      if (k === 'arrowright' || k === 'd') controlsRef.current.right = true;
      if (k === 'arrowup' || k === 'w') controlsRef.current.up = true;
      if (k === 'arrowdown' || k === 's') controlsRef.current.down = true;
      if (k === ' ') controlsRef.current.boost = true;
      if (k === 'e' && !e.repeat) {
        controlsRef.current.rescue = true;
        rescueQueuedRef.current = true;
      }
      if (k === 'escape' && !e.repeat) {
        setPhase((prev) => (prev === 'PLAYING' ? 'PAUSED' : prev === 'PAUSED' ? 'PLAYING' : prev));
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') controlsRef.current.left = false;
      if (k === 'arrowright' || k === 'd') controlsRef.current.right = false;
      if (k === 'arrowup' || k === 'w') controlsRef.current.up = false;
      if (k === 'arrowdown' || k === 's') controlsRef.current.down = false;
      if (k === ' ') controlsRef.current.boost = false;
      if (k === 'e') controlsRef.current.rescue = false;
    };

    const onBlur = () => {
      controlsRef.current = {
        left: false,
        right: false,
        up: false,
        down: false,
        boost: false,
        rescue: false,
      };
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  // Main 60 FPS Space Rescue Simulation & Pixel-Art Renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudTimer = 0;

    const spawnBurst = (x: number, y: number, color: string, count: number, speed = 110) => {
      const w = worldRef.current;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (0.3 + Math.random() * 0.8) * speed;
        const life = 0.25 + Math.random() * 0.35;
        w.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 3 + Math.floor(Math.random() * 3),
          color,
          life,
          maxLife: life,
        });
      }
    };

    const completeCurrentMission = () => {
      const w = worldRef.current;
      const starsCollected = w.pickups.filter((p) => p.kind === 'star' && p.collected).length;
      const rescuedCount = w.astronauts.filter((a) => a.rescued).length;

      spaceSfx.missionComplete(soundOnRef.current);
      setPhase('MISSION_COMPLETE');

      setSave((prev) => {
        const completedMissions = prev.completedMissions.includes(mission.id)
          ? prev.completedMissions
          : [...prev.completedMissions, mission.id];
        const next: SpaceRescueSave = {
          ...prev,
          unlockedMission: Math.min(
            SPACE_MISSIONS.length,
            Math.max(prev.unlockedMission, mission.id + 1)
          ),
          completedMissions,
          bestStars: {
            ...prev.bestStars,
            [mission.id]: Math.max(prev.bestStars[mission.id] ?? 0, starsCollected),
          },
          totalRescued: prev.totalRescued + rescuedCount,
        };
        saveSpaceRescueSave(next);
        return next;
      });

      // Award World 09 completion XP to the Digital Universe portfolio on first mission clear
      if (!portfolioCompletedRef.current) {
        portfolioCompletedRef.current = true;
        const score = Math.min(100, 75 + starsCollected * 4);
        onComplete(score);
      }
    };

    const update = (dt: number) => {
      const w = worldRef.current;
      w.time += dt;
      if (phaseRef.current !== 'PLAYING') return;

      const ctrl = controlsRef.current;
      const ship = w.ship;

      if (ship.invulnTimer > 0) ship.invulnTimer = Math.max(0, ship.invulnTimer - dt);
      if (w.shakeTimer > 0) w.shakeTimer = Math.max(0, w.shakeTimer - dt);
      if (w.boostSfxCooldown > 0) w.boostSfxCooldown = Math.max(0, w.boostSfxCooldown - dt);

      // Directional input vector
      let ax = (ctrl.right ? 1 : 0) - (ctrl.left ? 1 : 0);
      let ay = (ctrl.down ? 1 : 0) - (ctrl.up ? 1 : 0);
      const moving = ax !== 0 || ay !== 0;
      if (moving) {
        const len = Math.hypot(ax, ay);
        ax /= len;
        ay /= len;
      }

      // Boost mechanic
      const canBoost = ctrl.boost && ship.energy > 5 && ship.fuel > 2;
      ship.boosting = canBoost && moving;
      if (ship.boosting) {
        ship.energy = Math.max(0, ship.energy - 34 * dt);
        ship.fuel = Math.max(0, ship.fuel - 6.5 * dt);
        if (w.boostSfxCooldown <= 0) {
          spaceSfx.boost(soundOnRef.current);
          w.boostSfxCooldown = 0.22;
        }
      } else {
        ship.energy = Math.min(100, ship.energy + 15 * dt);
        if (moving && ship.fuel > 0) {
          ship.fuel = Math.max(0, ship.fuel - 2.1 * dt);
        }
      }

      // Smooth responsive flight physics (reserve thrusters keep working gently if fuel hits 0)
      const fuelFactor = ship.fuel > 0 ? 1 : 0.45;
      const accel = (ship.boosting ? 760 : 480) * fuelFactor;
      const maxSpeed = (ship.boosting ? 330 : 210) * fuelFactor;

      if (moving) {
        ship.vx += ax * accel * dt;
        ship.vy += ay * accel * dt;
        const targetAngle = Math.atan2(ay, ax);
        let diff = targetAngle - ship.angle;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ship.angle += diff * Math.min(1, dt * 13);

        // Thruster exhaust particles
        if (Math.random() < (ship.boosting ? 0.9 : 0.45)) {
          const tailX = ship.x - Math.cos(ship.angle) * 16;
          const tailY = ship.y - Math.sin(ship.angle) * 16;
          w.particles.push({
            x: tailX + (Math.random() - 0.5) * 4,
            y: tailY + (Math.random() - 0.5) * 4,
            vx: -Math.cos(ship.angle) * (ship.boosting ? 140 : 75) + (Math.random() - 0.5) * 28,
            vy: -Math.sin(ship.angle) * (ship.boosting ? 140 : 75) + (Math.random() - 0.5) * 28,
            size: ship.boosting ? 4 : 3,
            color: ship.boosting ? '#FEF08A' : '#E08E6D',
            life: 0.22,
            maxLife: 0.22,
          });
        }
      } else {
        // Gentle space damping for crisp control
        const damp = Math.pow(0.08, dt);
        ship.vx *= damp;
        ship.vy *= damp;
      }

      const spd = Math.hypot(ship.vx, ship.vy);
      if (spd > maxSpeed) {
        ship.vx = (ship.vx / spd) * maxSpeed;
        ship.vy = (ship.vy / spd) * maxSpeed;
      }

      ship.x = Math.max(26, Math.min(mission.worldW - 26, ship.x + ship.vx * dt));
      ship.y = Math.max(26, Math.min(mission.worldH - 26, ship.y + ship.vy * dt));

      // Check proximity to astronauts & station
      let nearTarget: 'astronaut' | 'station' | null = null;
      let statusLine = mission.objective;
      let rescuedCount = w.astronauts.filter((a) => a.rescued).length;

      const pressedRescue = rescueQueuedRef.current;
      rescueQueuedRef.current = false;

      if (pressedRescue) {
        // Always fire an interactive SOS sonar pulse from the ship
        w.pings.push({ x: ship.x, y: ship.y, radius: 14, maxRadius: 155, alpha: 0.9 });
      }

      for (const astro of w.astronauts) {
        if (astro.rescued) continue;
        astro.bobPhase += dt * 2.2;
        astro.sosPhase = (astro.sosPhase + dt * 0.75) % 1;
        const dist = Math.hypot(ship.x - astro.x, ship.y - astro.y);
        if (dist < 76) {
          nearTarget = 'astronaut';
          statusLine = `In tractor range of ${astro.name} — tap RESCUE (E)!`;
        }
        // Rescue by tapping RESCUE within 80px OR flying right up to the pod (<34px)
        if ((pressedRescue && dist < 84) || dist < 34) {
          astro.rescued = true;
          rescuedCount += 1;
          spaceSfx.rescue(soundOnRef.current);
          spawnBurst(astro.x, astro.y, '#9BA378', 18, 125);
          spawnBurst(astro.x, astro.y, '#FAF6EF', 10, 90);
          statusLine = `Rescued ${astro.name}! (${rescuedCount}/${w.astronauts.length})`;
        }
      }

      const allRescued = rescuedCount === w.astronauts.length;
      const distStation = Math.hypot(ship.x - w.station.x, ship.y - w.station.y);
      if (allRescued) {
        if (distStation < 92) {
          nearTarget = 'station';
          statusLine = 'Docking ring aligned — tap RESCUE (E) or fly inside to finish!';
        } else {
          statusLine = 'All astronauts aboard! Follow the olive beacon back to the Rescue Station.';
        }
        if ((pressedRescue && distStation < 96) || distStation < 48) {
          completeCurrentMission();
          return;
        }
      } else if (pressedRescue && nearTarget === null) {
        spaceSfx.ping(soundOnRef.current);
        statusLine = 'SOS Sonar Ping sent — follow the amber arrows to stranded astronauts!';
      }

      // Collectibles
      for (const item of w.pickups) {
        if (item.collected) continue;
        item.phase += dt * 3;
        const dist = Math.hypot(ship.x - item.x, ship.y - item.y);
        if (dist < ship.radius + 16) {
          item.collected = true;
          if (item.kind === 'star') {
            spaceSfx.pickupStar(soundOnRef.current);
            spawnBurst(item.x, item.y, '#FDE047', 12, 100);
          } else if (item.kind === 'fuel') {
            ship.fuel = Math.min(100, ship.fuel + 30);
            spaceSfx.pickupFuel(soundOnRef.current);
            spawnBurst(item.x, item.y, '#E08E6D', 12, 95);
          } else {
            ship.energy = Math.min(100, ship.energy + 40);
            ship.health = Math.min(100, ship.health + 12);
            spaceSfx.pickupFuel(soundOnRef.current);
            spawnBurst(item.x, item.y, '#9BA378', 12, 95);
          }
        }
      }

      // Asteroids drift, bounce softly off sector edges, and collide with player ship
      for (const ast of w.asteroids) {
        ast.x += ast.vx * dt;
        ast.y += ast.vy * dt;
        ast.angle += ast.spin * dt;

        if (ast.x < ast.radius + 12 || ast.x > mission.worldW - ast.radius - 12) {
          ast.vx *= -1;
          ast.x = Math.max(ast.radius + 12, Math.min(mission.worldW - ast.radius - 12, ast.x));
        }
        if (ast.y < ast.radius + 12 || ast.y > mission.worldH - ast.radius - 12) {
          ast.vy *= -1;
          ast.y = Math.max(ast.radius + 12, Math.min(mission.worldH - ast.radius - 12, ast.y));
        }

        // Keep asteroids from camping directly inside the Rescue Station dock
        const stDist = Math.hypot(ast.x - w.station.x, ast.y - w.station.y);
        if (stDist < w.station.radius + ast.radius + 26) {
          const nx = (ast.x - w.station.x) / Math.max(1, stDist);
          const ny = (ast.y - w.station.y) / Math.max(1, stDist);
          ast.vx = Math.abs(ast.vx) * Math.sign(nx || 1);
          ast.vy = Math.abs(ast.vy) * Math.sign(ny || 1);
        }

        // Player collision
        const dShip = Math.hypot(ship.x - ast.x, ship.y - ast.y);
        if (dShip < ship.radius + ast.radius - 3 && ship.invulnTimer <= 0) {
          const nx = (ship.x - ast.x) / Math.max(1, dShip);
          const ny = (ship.y - ast.y) / Math.max(1, dShip);
          ship.vx = nx * 210;
          ship.vy = ny * 210;
          ship.health = Math.max(0, ship.health - 22);
          ship.invulnTimer = 1.05;
          w.shakeTimer = 0.24;
          spaceSfx.hit(soundOnRef.current);
          spawnBurst((ship.x + ast.x) * 0.5, (ship.y + ast.y) * 0.5, '#E08E6D', 16, 150);

          if (ship.health <= 0) {
            setPhase('MISSION_FAILED');
            return;
          }
        }
      }

      // Update sonar pings & particles
      for (let i = w.pings.length - 1; i >= 0; i--) {
        const ping = w.pings[i];
        ping.radius += 220 * dt;
        ping.alpha = Math.max(0, 1 - ping.radius / ping.maxRadius);
        if (ping.radius >= ping.maxRadius) w.pings.splice(i, 1);
      }
      for (let i = w.particles.length - 1; i >= 0; i--) {
        const pt = w.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          w.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }

      // Smooth camera follow clamped to mission sector
      const desiredCamX = Math.max(0, Math.min(mission.worldW - CANVAS_W, ship.x - CANVAS_W * 0.5));
      const desiredCamY = Math.max(0, Math.min(mission.worldH - CANVAS_H, ship.y - CANVAS_H * 0.5));
      const camLerp = 1 - Math.exp(-7 * dt);
      w.camX += (desiredCamX - w.camX) * camLerp;
      w.camY += (desiredCamY - w.camY) * camLerp;

      // Throttled HUD state update (~15 Hz)
      hudTimer += dt;
      if (hudTimer >= 0.065) {
        hudTimer = 0;
        const stars = w.pickups.filter((p) => p.kind === 'star' && p.collected).length;
        setHud({
          health: Math.round(ship.health),
          fuel: Math.round(ship.fuel),
          energy: Math.round(ship.energy),
          rescued: rescuedCount,
          totalAstronauts: w.astronauts.length,
          stars,
          totalStars: mission.starCount,
          nearTarget,
          statusLine,
        });
      }
    };

    const draw = () => {
      const w = worldRef.current;
      const pal = mission.palette;

      // 1. Deep earthy space gradient backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      bg.addColorStop(0, pal.bgTop);
      bg.addColorStop(1, pal.bgBottom);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Soft pixel nebula clouds
      const drawNebula = (nx: number, ny: number, r: number, color: string) => {
        const gx = nx - w.camX * 0.25;
        const gy = ny - w.camY * 0.25;
        const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, r);
        grad.addColorStop(0, color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
      };
      drawNebula(280, 180, 210, pal.nebulaA);
      drawNebula(620, 340, 240, pal.nebulaB);
      drawNebula(460, 110, 170, pal.nebulaA);

      // 2. Parallax twinkling stars
      for (const st of w.bgStars) {
        const sx = ((st.x - w.camX * st.parallax) % CANVAS_W + CANVAS_W) % CANVAS_W;
        const sy = ((st.y - w.camY * st.parallax) % CANVAS_H + CANVAS_H) % CANVAS_H;
        const alpha = 0.35 + 0.65 * Math.abs(Math.sin(w.time * 1.8 + st.twinkle));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pal.starTint;
        ctx.fillRect(Math.round(sx), Math.round(sy), st.size, st.size);
      }
      ctx.globalAlpha = 1;

      // Camera transform + subtle hit shake
      const shakeX = w.shakeTimer > 0 ? (Math.random() - 0.5) * 9 : 0;
      const shakeY = w.shakeTimer > 0 ? (Math.random() - 0.5) * 9 : 0;

      ctx.save();
      ctx.translate(-Math.round(w.camX + shakeX), -Math.round(w.camY + shakeY));

      // 3. Animated Pixel-Art Planets
      for (const pl of mission.planets) {
        const py = pl.y + Math.sin(w.time * 0.6 + pl.x) * 4;
        // Soft atmospheric halo
        const glow = ctx.createRadialGradient(pl.x, py, pl.radius * 0.7, pl.x, py, pl.radius * 1.45);
        glow.addColorStop(0, 'rgba(243, 235, 221, 0.14)');
        glow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = glow;
        ctx.fillRect(pl.x - pl.radius * 1.5, py - pl.radius * 1.5, pl.radius * 3, pl.radius * 3);

        // Back ring arc
        if (pl.hasRing) {
          ctx.strokeStyle = pl.ringColor ?? '#E5D6C3';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(pl.x, py, pl.radius * 1.55, pl.radius * 0.36, -0.22, Math.PI, Math.PI * 2);
          ctx.stroke();
        }

        // Planet sphere + stepped shading band + pixel craters
        ctx.fillStyle = pl.color;
        ctx.beginPath();
        ctx.arc(pl.x, py, pl.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.beginPath();
        ctx.arc(pl.x, py, pl.radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = pl.bandColor;
        ctx.fillRect(pl.x - pl.radius, py - pl.radius * 0.35, pl.radius * 2, pl.radius * 0.28);
        ctx.fillStyle = pl.craterColor;
        ctx.fillRect(pl.x - pl.radius * 0.35, py + pl.radius * 0.15, 14, 10);
        ctx.fillRect(pl.x + pl.radius * 0.2, py - pl.radius * 0.55, 10, 10);
        ctx.fillRect(pl.x + pl.radius * 0.3, py + pl.radius * 0.32, 16, 12);
        ctx.restore();

        // Front ring arc
        if (pl.hasRing) {
          ctx.strokeStyle = pl.ringColor ?? '#E5D6C3';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.ellipse(pl.x, py, pl.radius * 1.55, pl.radius * 0.36, -0.22, 0, Math.PI);
          ctx.stroke();
        }
      }

      // Sector boundary frame
      ctx.strokeStyle = 'rgba(203, 187, 168, 0.22)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 8]);
      ctx.strokeRect(10, 10, mission.worldW - 20, mission.worldH - 20);
      ctx.setLineDash([]);

      // 4. Rescue Station
      const st = w.station;
      const allRescued = w.astronauts.every((a) => a.rescued);
      ctx.save();
      ctx.translate(st.x, st.y);

      // Docking ring glow
      ctx.strokeStyle = allRescued ? '#9BA378' : 'rgba(203, 187, 168, 0.38)';
      ctx.lineWidth = allRescued ? 3.5 : 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, st.radius + Math.sin(w.time * 4) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Station pixel body + solar panels
      ctx.fillStyle = '#4A3B31';
      ctx.fillRect(-34, -8, 68, 16);
      ctx.fillStyle = '#747A52';
      ctx.fillRect(-44, -22, 16, 44);
      ctx.fillRect(28, -22, 16, 44);
      ctx.fillStyle = '#E5D6C3';
      ctx.fillRect(-16, -16, 32, 32);
      ctx.fillStyle = '#B86F52';
      ctx.fillRect(-10, -10, 20, 20);
      ctx.fillStyle = allRescued ? '#FEF08A' : '#FAF6EF';
      ctx.fillRect(-4, -4, 8, 8);
      ctx.restore();

      // Station label
      ctx.fillStyle = allRescued ? '#C7D39B' : '#E5D6C3';
      ctx.font = 'bold 10px "Silkscreen", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(allRescued ? 'DOCK HERE!' : 'RESCUE BASE', st.x, st.y - st.radius - 10);

      // 5. Collectibles (Stars, Fuel Cells, Energy Orbs)
      for (const item of w.pickups) {
        if (item.collected) continue;
        const bob = Math.sin(item.phase) * 3.5;
        const iy = item.y + bob;

        if (item.kind === 'star') {
          ctx.fillStyle = '#FDE047';
          ctx.fillRect(item.x - 2, iy - 8, 4, 16);
          ctx.fillRect(item.x - 8, iy - 2, 16, 4);
          ctx.fillStyle = '#FFFBEB';
          ctx.fillRect(item.x - 3, iy - 3, 6, 6);
        } else if (item.kind === 'fuel') {
          ctx.fillStyle = '#B86F52';
          ctx.fillRect(item.x - 8, iy - 9, 16, 18);
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(item.x - 5, iy - 12, 10, 4);
          ctx.fillStyle = '#FDE047';
          ctx.fillRect(item.x - 4, iy - 3, 8, 6);
        } else {
          ctx.fillStyle = 'rgba(155, 163, 120, 0.35)';
          ctx.beginPath();
          ctx.arc(item.x, iy, 13, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#9BA378';
          ctx.fillRect(item.x - 6, iy - 6, 12, 12);
          ctx.fillStyle = '#FAF6EF';
          ctx.fillRect(item.x - 2, iy - 2, 4, 4);
        }
      }

      // 6. Stranded Astronauts + Expanding SOS Signal Waves
      for (const astro of w.astronauts) {
        if (astro.rescued) continue;
        const ay = astro.y + Math.sin(astro.bobPhase) * 4;
        const dist = Math.hypot(w.ship.x - astro.x, w.ship.y - astro.y);

        // Expanding SOS radio ring
        const sosR = 14 + astro.sosPhase * 42;
        ctx.strokeStyle = `rgba(224, 142, 109, ${1 - astro.sosPhase})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(astro.x, ay, sosR, 0, Math.PI * 2);
        ctx.stroke();

        // Tractor beam range highlight when ship is close
        if (dist < 84) {
          ctx.strokeStyle = '#9BA378';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(astro.x, ay, 28, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Pixel-art Astronaut sprite
        ctx.fillStyle = '#FAF6EF';
        ctx.fillRect(astro.x - 6, ay - 8, 12, 12); // Helmet
        ctx.fillStyle = '#2B211B';
        ctx.fillRect(astro.x - 4, ay - 6, 8, 6); // Visor
        ctx.fillStyle = '#C98264';
        ctx.fillRect(astro.x - 5, ay + 4, 10, 9); // Spacesuit torso
        ctx.fillStyle = '#FAF6EF';
        const waveY = Math.sin(w.time * 8 + astro.id) > 0 ? -2 : 2;
        ctx.fillRect(astro.x + 5, ay + 3 + waveY, 4, 4); // Waving arm
        ctx.fillRect(astro.x - 9, ay + 5, 4, 4);

        ctx.fillStyle = '#F3EBDD';
        ctx.font = 'bold 9px "Silkscreen", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SOS', astro.x, ay - 15);
      }

      // 7. Tumbling Pixel Asteroids
      for (const ast of w.asteroids) {
        ctx.save();
        ctx.translate(ast.x, ast.y);
        ctx.rotate(ast.angle);

        ctx.fillStyle = '#6B584C';
        ctx.beginPath();
        const sides = 7;
        for (let i = 0; i < sides; i++) {
          const ang = (i / sides) * Math.PI * 2;
          const jag = 0.8 + 0.25 * Math.sin(ast.seed + i * 2.3);
          const px = Math.cos(ang) * ast.radius * jag;
          const py = Math.sin(ang) * ast.radius * jag;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#9E897B';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Pixel craters
        ctx.fillStyle = '#473931';
        ctx.fillRect(-ast.radius * 0.32, -ast.radius * 0.2, 6, 6);
        ctx.fillRect(ast.radius * 0.12, ast.radius * 0.12, 5, 5);
        ctx.restore();
      }

      // 8. Sonar Pings & Particles
      for (const ping of w.pings) {
        ctx.strokeStyle = `rgba(155, 163, 120, ${ping.alpha})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(ping.x, ping.y, ping.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (const pt of w.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - pt.size * 0.5, pt.y - pt.size * 0.5, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      // 9. Player Spaceship (Signal-AI Rescue Craft)
      const ship = w.ship;
      const blinkSkip = ship.invulnTimer > 0 && Math.floor(w.time * 18) % 2 === 0;
      if (!blinkSkip) {
        ctx.save();
        ctx.translate(ship.x, ship.y);
        ctx.rotate(ship.angle);

        // Thruster flame
        if (Math.hypot(ship.vx, ship.vy) > 25) {
          const flameLen = ship.boosting ? 22 + Math.random() * 8 : 11 + Math.random() * 5;
          ctx.fillStyle = ship.boosting ? '#FEF08A' : '#E08E6D';
          ctx.beginPath();
          ctx.moveTo(-14, -5);
          ctx.lineTo(-14 - flameLen, 0);
          ctx.lineTo(-14, 5);
          ctx.closePath();
          ctx.fill();
        }

        // Wings
        ctx.fillStyle = '#747A52';
        ctx.beginPath();
        ctx.moveTo(-12, -14);
        ctx.lineTo(4, -7);
        ctx.lineTo(-12, -4);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-12, 14);
        ctx.lineTo(4, 7);
        ctx.lineTo(-12, 4);
        ctx.closePath();
        ctx.fill();

        // Main cream & terracotta fuselage
        ctx.fillStyle = '#FAF6EF';
        ctx.beginPath();
        ctx.moveTo(20, 0);
        ctx.lineTo(-10, -10);
        ctx.lineTo(-15, -6);
        ctx.lineTo(-15, 6);
        ctx.lineTo(-10, 10);
        ctx.closePath();
        ctx.fill();

        // Terracotta nose stripe
        ctx.fillStyle = '#B86F52';
        ctx.fillRect(-8, -5, 16, 10);

        // Cockpit glass
        ctx.fillStyle = '#352820';
        ctx.fillRect(3, -4, 7, 8);
        ctx.fillStyle = '#9BA378';
        ctx.fillRect(5, -2, 3, 4);

        ctx.restore();
      }

      ctx.restore();

      // 10. Off-Screen Directional SOS / Station Beacon Arrows (HUD overlay on canvas edges)
      const targets = allRescued
        ? [{ x: w.station.x, y: w.station.y, color: '#9BA378', label: 'BASE' }]
        : w.astronauts
            .filter((a) => !a.rescued)
            .map((a) => ({ x: a.x, y: a.y, color: '#E08E6D', label: 'SOS' }));

      for (const tgt of targets) {
        const sx = tgt.x - w.camX;
        const sy = tgt.y - w.camY;
        if (sx >= 18 && sx <= CANVAS_W - 18 && sy >= 18 && sy <= CANVAS_H - 18) continue;

        const ang = Math.atan2(sy - CANVAS_H * 0.5, sx - CANVAS_W * 0.5);
        const ix = Math.max(26, Math.min(CANVAS_W - 26, CANVAS_W * 0.5 + Math.cos(ang) * (CANVAS_W * 0.45)));
        const iy = Math.max(26, Math.min(CANVAS_H - 26, CANVAS_H * 0.5 + Math.sin(ang) * (CANVAS_H * 0.43)));

        ctx.save();
        ctx.translate(ix, iy);
        ctx.rotate(ang);
        ctx.fillStyle = tgt.color;
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(-7, -7);
        ctx.lineTo(-4, 0);
        ctx.lineTo(-7, 7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.fillStyle = tgt.color;
        ctx.font = 'bold 9px "Silkscreen", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(tgt.label, ix, iy + 16);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      update(dt);
      draw();
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [mission, onComplete]);

  const allMissionsCleared = save.completedMissions.length === SPACE_MISSIONS.length;

  return (
    <div className="space-y-3.5 select-none">
      {/* Top Game Title & Utility Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs">
            <Rocket className="h-4 w-4 text-[#B86F52] dark:text-[#C98264] shrink-0" />
            <span className="font-pixel text-[11px] tracking-wider text-[#352820] dark:text-[#F3EBDD]">
              SIGNAL-AI: SPACE RESCUE
            </span>
          </div>
          <p className="mt-0.5 text-xs text-[#817467] dark:text-[#B8AA9B]">
            {mission.code} · {mission.name} · {mission.galaxy}
          </p>
        </div>

        {/* Utility Controls: Mute, Pause, Restart */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={save.muted ? 'Unmute game sound' : 'Mute game sound'}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] active:scale-95 transition-transform"
          >
            {save.muted ? (
              <VolumeX className="h-4 w-4 text-[#B86F52]" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#747A52] dark:text-[#9BA378]" />
            )}
            <span className="hidden sm:inline">{save.muted ? 'Muted' : 'Sound'}</span>
          </button>

          {phase === 'PLAYING' || phase === 'PAUSED' ? (
            <button
              type="button"
              onClick={() => setPhase((p) => (p === 'PLAYING' ? 'PAUSED' : 'PLAYING'))}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] active:scale-95 transition-transform"
            >
              {phase === 'PAUSED' ? (
                <Play className="h-4 w-4 text-[#747A52]" />
              ) : (
                <Pause className="h-4 w-4 text-[#B86F52]" />
              )}
              <span>{phase === 'PAUSED' ? 'Resume' : 'Pause'}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={() => startMission(missionIdx)}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 text-xs font-medium text-[#352820] dark:text-[#F3EBDD] active:scale-95 transition-transform"
          >
            <RotateCcw className="h-4 w-4 text-[#817467]" />
            <span>Restart</span>
          </button>
        </div>
      </div>

      {/* 5-Mission Galaxy Selector Strip */}
      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
        {SPACE_MISSIONS.map((m, idx) => {
          const unlocked = m.id <= save.unlockedMission;
          const cleared = save.completedMissions.includes(m.id);
          const active = idx === missionIdx;
          return (
            <button
              key={m.id}
              type="button"
              disabled={!unlocked}
              onClick={() => {
                setMissionIdx(idx);
                worldRef.current = createMissionWorld(m);
                setHud({
                  health: 100,
                  fuel: 100,
                  energy: 100,
                  rescued: 0,
                  totalAstronauts: m.astronautCount,
                  stars: 0,
                  totalStars: m.starCount,
                  nearTarget: null,
                  statusLine: m.objective,
                });
                setPhase('BRIEFING');
              }}
              className={`flex min-h-[44px] flex-col items-center justify-center rounded-xl border-2 px-1 py-1.5 text-center transition-all ${
                active
                  ? 'border-[#B86F52] bg-[#E5D6C3] dark:border-[#C98264] dark:bg-[#3A2C23]'
                  : unlocked
                    ? 'border-[#CBBBA8] bg-[#F3EBDD] dark:border-[#4A3B31] dark:bg-[#292019] hover:border-[#B86F52]/60'
                    : 'cursor-not-allowed border-[#CBBBA8]/50 bg-[#E5D6C3]/45 opacity-55 dark:border-[#4A3B31]/50 dark:bg-[#211A16]'
              }`}
            >
              <div className="flex items-center gap-1 font-pixel text-[9px] sm:text-[10px] text-[#352820] dark:text-[#F3EBDD]">
                <span>{m.code}</span>
                {cleared ? (
                  <CheckCircle2 className="h-3 w-3 text-[#747A52] dark:text-[#9BA378]" />
                ) : !unlocked ? (
                  <Lock className="h-2.5 w-2.5 text-[#817467]" />
                ) : null}
              </div>
              <span className="mt-0.5 hidden text-[10px] text-[#66584D] dark:text-[#C8BCB0] sm:block truncate max-w-full px-1">
                {m.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Compact Telemetry HUD (Strictly Above Canvas — Zero Overlap) */}
      <div className="grid grid-cols-2 gap-2.5 rounded-xl border border-[#CBBBA8] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3 py-2.5 sm:grid-cols-4">
        {/* Health */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#352820] dark:text-[#F3EBDD]">
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 text-[#B86F52]" /> Hull
            </span>
            <span className="font-pixel text-[10px] tabular-nums">{hud.health}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E5D6C3] dark:bg-[#3A2D24]">
            <div
              className="h-full bg-[#B86F52] dark:bg-[#C98264] transition-all duration-150"
              style={{ width: `${hud.health}%` }}
            />
          </div>
        </div>

        {/* Fuel */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#352820] dark:text-[#F3EBDD]">
            <span className="inline-flex items-center gap-1">
              <Fuel className="h-3.5 w-3.5 text-[#C88B4B]" /> Fuel
            </span>
            <span className="font-pixel text-[10px] tabular-nums">{hud.fuel}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E5D6C3] dark:bg-[#3A2D24]">
            <div
              className="h-full bg-[#D49B54] transition-all duration-150"
              style={{ width: `${hud.fuel}%` }}
            />
          </div>
        </div>

        {/* Energy (Boost) */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-[#352820] dark:text-[#F3EBDD]">
            <span className="inline-flex items-center gap-1">
              <Zap className="h-3.5 w-3.5 text-[#747A52] dark:text-[#9BA378]" /> Energy
            </span>
            <span className="font-pixel text-[10px] tabular-nums">{hud.energy}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E5D6C3] dark:bg-[#3A2D24]">
            <div
              className="h-full bg-[#747A52] dark:bg-[#9BA378] transition-all duration-150"
              style={{ width: `${hud.energy}%` }}
            />
          </div>
        </div>

        {/* Rescued & Stars Counters */}
        <div className="flex items-center justify-between gap-2 border-t border-[#E5D6C3] pt-1 sm:border-t-0 sm:pt-0 sm:pl-2">
          <div>
            <p className="text-[10px] text-[#817467] dark:text-[#B8AA9B]">Rescued</p>
            <p className="font-pixel text-xs text-[#352820] dark:text-[#F3EBDD] tabular-nums">
              {hud.rescued}/{hud.totalAstronauts}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-[#817467] dark:text-[#B8AA9B]">Stars</p>
            <p className="inline-flex items-center gap-1 font-pixel text-xs text-[#B86F52] dark:text-[#E8B666] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-current" />
              {hud.stars}/{hud.totalStars}
            </p>
          </div>
        </div>
      </div>

      {/* Dedicated Unobstructed 2D Space Canvas Viewport */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#1E1614] shadow-inner">
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="block h-auto w-full"
          style={{ imageRendering: 'pixelated' }}
        />

        {/* BRIEFING OVERLAY */}
        {phase === 'BRIEFING' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1A1310]/85 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-md rounded-2xl border-2 border-[#B86F52] bg-[#FAF6EF] p-5 text-center shadow-2xl dark:border-[#C98264] dark:bg-[#2B211B]">
              <p className="font-pixel text-[10px] tracking-widest text-[#B86F52] dark:text-[#C98264]">
                {mission.code} · {mission.galaxy} · {mission.difficulty}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                {mission.name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#66584D] dark:text-[#C8BCB0]">
                {mission.objective}
              </p>

              <div className="mt-3 flex items-center justify-center gap-4 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
                <span>{mission.astronautCount} Astronauts</span>
                <span aria-hidden="true">·</span>
                <span>{mission.starCount} Stars</span>
                <span aria-hidden="true">·</span>
                <span>{mission.asteroidCount} Asteroids</span>
              </div>

              <button
                type="button"
                onClick={() => startMission(missionIdx)}
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#B86F52] px-5 font-pixel text-xs tracking-wider text-[#FAF6EF] shadow-md hover:bg-[#A45F44] active:scale-[0.98] dark:bg-[#C98264] dark:text-[#211A16]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>LAUNCH MISSION</span>
              </button>
            </div>
          </div>
        )}

        {/* PAUSED OVERLAY */}
        {phase === 'PAUSED' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1A1310]/80 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-xs rounded-2xl border-2 border-[#CBBBA8] bg-[#FAF6EF] p-5 text-center shadow-2xl dark:border-[#4A3B31] dark:bg-[#2B211B]">
              <p className="font-pixel text-[10px] tracking-widest text-[#747A52] dark:text-[#9BA378]">
                FLIGHT PAUSED
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-[#352820] dark:text-[#F3EBDD]">
                {mission.name}
              </h3>
              <div className="mt-4 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => setPhase('PLAYING')}
                  className="min-h-[46px] rounded-xl bg-[#747A52] font-pixel text-xs text-[#FAF6EF] active:scale-[0.98] dark:bg-[#9BA378] dark:text-[#211A16]"
                >
                  RESUME FLIGHT
                </button>
                <button
                  type="button"
                  onClick={() => startMission(missionIdx)}
                  className="min-h-[44px] rounded-xl border border-[#CBBBA8] bg-[#F3EBDD] font-pixel text-[11px] text-[#352820] active:scale-[0.98] dark:border-[#4A3B31] dark:bg-[#211A16] dark:text-[#F3EBDD]"
                >
                  RESTART MISSION
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MISSION COMPLETE OVERLAY */}
        {phase === 'MISSION_COMPLETE' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1A1310]/85 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-md rounded-2xl border-2 border-[#747A52] bg-[#FAF6EF] p-5 text-center shadow-2xl dark:border-[#9BA378] dark:bg-[#2B211B]">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#747A52] text-[#FAF6EF] dark:bg-[#9BA378] dark:text-[#211A16]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <p className="mt-3 font-pixel text-[10px] tracking-widest text-[#747A52] dark:text-[#9BA378]">
                MISSION ACCOMPLISHED
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                {mission.name} Secured!
              </h3>
              <p className="mt-1.5 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                {allMissionsCleared
                  ? 'All 5 galaxies have been rescued across the Signal-AI star sector!'
                  : missionIdx < SPACE_MISSIONS.length - 1
                    ? `Unlocked next galaxy: ${SPACE_MISSIONS[missionIdx + 1].galaxy}!`
                    : 'Every astronaut returned safely to the Rescue Station.'}
              </p>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-[#E5D6C3] bg-[#F3EBDD] p-2.5 dark:border-[#4A3B31] dark:bg-[#211A16]">
                  <p className="text-[10px] text-[#817467]">Astronauts Saved</p>
                  <p className="font-pixel text-sm text-[#747A52] dark:text-[#9BA378]">
                    {hud.rescued}/{hud.totalAstronauts}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E5D6C3] bg-[#F3EBDD] p-2.5 dark:border-[#4A3B31] dark:bg-[#211A16]">
                  <p className="text-[10px] text-[#817467]">Stars Collected</p>
                  <p className="font-pixel text-sm text-[#B86F52] dark:text-[#E8B666]">
                    {hud.stars}/{hud.totalStars}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                {missionIdx < SPACE_MISSIONS.length - 1 && (
                  <button
                    type="button"
                    onClick={() => startMission(missionIdx + 1)}
                    className="flex-1 min-h-[46px] rounded-xl bg-[#B86F52] px-4 font-pixel text-xs text-[#FAF6EF] active:scale-[0.98] dark:bg-[#C98264] dark:text-[#211A16]"
                  >
                    NEXT GALAXY
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startMission(missionIdx)}
                  className="flex-1 min-h-[46px] rounded-xl border border-[#CBBBA8] bg-[#F3EBDD] px-4 font-pixel text-[11px] text-[#352820] active:scale-[0.98] dark:border-[#4A3B31] dark:bg-[#211A16] dark:text-[#F3EBDD]"
                >
                  REPLAY MISSION
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MISSION FAILED OVERLAY */}
        {phase === 'MISSION_FAILED' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1A1310]/85 p-4 backdrop-blur-[2px]">
            <div className="w-full max-w-sm rounded-2xl border-2 border-[#B86F52] bg-[#FAF6EF] p-5 text-center shadow-2xl dark:border-[#C98264] dark:bg-[#2B211B]">
              <p className="font-pixel text-[10px] tracking-widest text-[#B86F52] dark:text-[#C98264]">
                HULL BREACHED
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#352820] dark:text-[#F3EBDD]">
                Return to Hangar
              </h3>
              <p className="mt-2 text-xs text-[#66584D] dark:text-[#C8BCB0]">
                Asteroids damaged the rescue craft. Relaunch with full hull, fuel, and energy!
              </p>
              <button
                type="button"
                onClick={() => startMission(missionIdx)}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#B86F52] font-pixel text-xs text-[#FAF6EF] active:scale-[0.98] dark:bg-[#C98264] dark:text-[#211A16]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>TRY AGAIN</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Mission Guidance Strip */}
      <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E5D6C3] dark:border-[#4A3B31] bg-[#F3EBDD] dark:bg-[#292019] px-3.5 py-2 text-xs text-[#4F3F34] dark:text-[#DDD1C4]">
        <span className="inline-flex items-center gap-2 min-w-0">
          <Compass className="h-4 w-4 shrink-0 text-[#B86F52] dark:text-[#C98264]" />
          <span className="truncate">{hud.statusLine}</span>
        </span>
        <span className="hidden md:inline font-pixel text-[9px] text-[#817467] dark:text-[#B8AA9B] shrink-0">
          WASD / ARROWS · SPACE BOOST · E RESCUE
        </span>
      </div>

      {/* =====================================================================
          DEDICATED LARGE ANDROID-FRIENDLY MULTI-TOUCH CONTROL DECK
          Positioned comfortably below the gameplay viewport — never overlaps!
         ===================================================================== */}
      <div className="rounded-2xl border-2 border-[#CBBBA8] dark:border-[#4A3B31] bg-[#E5D6C3]/70 dark:bg-[#261D17] p-3 sm:p-4">
        <div className="flex items-center justify-between gap-3 sm:gap-4">
          {/* LEFT THUMB CLUSTER: Large Movement Pad (Left, Right, Up, Down) */}
          <div className="flex flex-col items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              {...bindControlButton('up')}
              aria-label="Fly Up"
              className={`touch-none flex h-[54px] w-[68px] sm:h-[60px] sm:w-[84px] flex-col items-center justify-center rounded-2xl border-2 font-pixel text-[10px] shadow-sm transition-transform duration-75 ${
                pressedVisual.up
                  ? 'scale-95 border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                  : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] dark:border-[#4A3B31] dark:bg-[#352820] dark:text-[#F3EBDD]'
              }`}
            >
              <ArrowUp className="h-6 w-6" />
              <span className="mt-0.5 leading-none">UP</span>
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                {...bindControlButton('left')}
                aria-label="Fly Left"
                className={`touch-none flex h-[62px] w-[68px] sm:h-[64px] sm:w-[86px] flex-col items-center justify-center rounded-2xl border-2 font-pixel text-[10px] shadow-sm transition-transform duration-75 ${
                  pressedVisual.left
                    ? 'scale-95 border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] dark:border-[#4A3B31] dark:bg-[#352820] dark:text-[#F3EBDD]'
                }`}
              >
                <ArrowLeft className="h-6 w-6" />
                <span className="mt-0.5 leading-none">LEFT</span>
              </button>

              <button
                type="button"
                {...bindControlButton('right')}
                aria-label="Fly Right"
                className={`touch-none flex h-[62px] w-[68px] sm:h-[64px] sm:w-[86px] flex-col items-center justify-center rounded-2xl border-2 font-pixel text-[10px] shadow-sm transition-transform duration-75 ${
                  pressedVisual.right
                    ? 'scale-95 border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                    : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] dark:border-[#4A3B31] dark:bg-[#352820] dark:text-[#F3EBDD]'
                }`}
              >
                <ArrowRight className="h-6 w-6" />
                <span className="mt-0.5 leading-none">RIGHT</span>
              </button>
            </div>

            <button
              type="button"
              {...bindControlButton('down')}
              aria-label="Fly Down"
              className={`touch-none flex h-[54px] w-[68px] sm:h-[60px] sm:w-[84px] flex-col items-center justify-center rounded-2xl border-2 font-pixel text-[10px] shadow-sm transition-transform duration-75 ${
                pressedVisual.down
                  ? 'scale-95 border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
                  : 'border-[#CBBBA8] bg-[#FAF6EF] text-[#352820] dark:border-[#4A3B31] dark:bg-[#352820] dark:text-[#F3EBDD]'
              }`}
            >
              <ArrowDown className="h-6 w-6" />
              <span className="mt-0.5 leading-none">DOWN</span>
            </button>
          </div>

          {/* RIGHT THUMB CLUSTER: Extra-Large RESCUE (Interact) & BOOST Buttons */}
          <div className="flex flex-col items-end gap-3 sm:gap-3.5 shrink-0">
            <button
              type="button"
              {...bindControlButton('rescue')}
              onClick={triggerRescueAction}
              aria-label="Rescue Astronaut or Send SOS Ping"
              className={`touch-none flex h-[72px] w-[108px] sm:h-[78px] sm:w-[144px] flex-col items-center justify-center gap-1 rounded-2xl border-2 font-pixel text-[10px] sm:text-[11px] tracking-wider shadow-md transition-transform duration-75 ${
                pressedVisual.rescue
                  ? 'scale-95 border-[#565C3B] bg-[#565C3B] text-[#FAF6EF]'
                  : hud.nearTarget
                    ? 'border-[#FAF6EF] bg-[#747A52] text-[#FAF6EF] ring-2 ring-[#9BA378] dark:bg-[#9BA378] dark:text-[#211A16]'
                    : 'border-[#747A52] bg-[#747A52] text-[#FAF6EF] dark:border-[#9BA378] dark:bg-[#9BA378] dark:text-[#211A16]'
              }`}
            >
              <Radio className="h-6 w-6" />
              <span>{hud.nearTarget === 'station' ? 'DOCK BASE' : 'RESCUE'}</span>
            </button>

            <button
              type="button"
              {...bindControlButton('boost')}
              aria-label="Thruster Boost"
              className={`touch-none flex h-[72px] w-[108px] sm:h-[78px] sm:w-[144px] flex-col items-center justify-center gap-1 rounded-2xl border-2 font-pixel text-[10px] sm:text-[11px] tracking-wider shadow-md transition-transform duration-75 ${
                pressedVisual.boost
                  ? 'scale-95 border-[#8E4E37] bg-[#8E4E37] text-[#FAF6EF]'
                  : 'border-[#B86F52] bg-[#B86F52] text-[#FAF6EF] dark:border-[#C98264] dark:bg-[#C98264] dark:text-[#211A16]'
              }`}
            >
              <Flame className="h-6 w-6" />
              <span>BOOST</span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Save Summary Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#817467] dark:text-[#B8AA9B]">
        <span>
          Progress Saved Locally · Galaxies Unlocked {save.unlockedMission}/{SPACE_MISSIONS.length}
        </span>
        <span>Total Astronauts Rescued: {save.totalRescued}</span>
      </div>
    </div>
  );
}
