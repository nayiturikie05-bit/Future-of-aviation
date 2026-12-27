import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type AirfoilId = "naca2412" | "naca0012" | "supercritical";

interface AirfoilSpec {
  id: AirfoilId;
  name: string;
  camber: number;
  thickness: number;
  stallDeg: number;
  zeroLiftDeg: number;
  description: string;
}

const AIRFOILS: Record<AirfoilId, AirfoilSpec> = {
  naca2412: {
    id: "naca2412",
    name: "NACA 2412 (Trainer Wing)",
    camber: 0.04,
    thickness: 0.12,
    stallDeg: 15.5,
    zeroLiftDeg: -2.1,
    description: "Classic cambered wing offering predictable stall behavior and balanced climb efficiency.",
  },
  naca0012: {
    id: "naca0012",
    name: "NACA 0012 (Symmetric)",
    camber: 0,
    thickness: 0.12,
    stallDeg: 13.8,
    zeroLiftDeg: 0,
    description: "Symmetric profile used on tailplanes, helicopter rotors, and aerobatic control surfaces.",
  },
  supercritical: {
    id: "supercritical",
    name: "Supercritical SC(2)-0714",
    camber: 0.055,
    thickness: 0.14,
    stallDeg: 14.5,
    zeroLiftDeg: -3.0,
    description: "Flattened upper surface delays shock waves on modern high-subsonic airliners.",
  },
};

export function AerodynamicsSimulator() {
  const [airfoilId, setAirfoilId] = useState<AirfoilId>("naca2412");
  const [aoa, setAoa] = useState<number>(6);
  const [airspeedKts, setAirspeedKts] = useState<number>(180);
  const [altitudeFt, setAltitudeFt] = useState<number>(10000);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const spec = AIRFOILS[airfoilId];

  const physics = useMemo(() => {
    const tempK = Math.max(216.65, 288.15 - 0.0019812 * altitudeFt);
    const rho = 1.225 * Math.pow(tempK / 288.15, 4.256); // ISA density kg/m3
    const speedMs = airspeedKts * 0.514444;
    const dynamicPressure = 0.5 * rho * speedMs * speedMs; // Pa
    const wingAreaM2 = 22.0;

    const effectiveAoa = aoa - spec.zeroLiftDeg;
    const isStalled = aoa >= spec.stallDeg;
    const isWarning = aoa >= spec.stallDeg - 2.5 && !isStalled;

    let cl: number;
    let cd: number;
    if (!isStalled) {
      cl = 0.095 * effectiveAoa;
      cd = 0.016 + 0.042 * cl * cl;
    } else {
      const overshoot = aoa - spec.stallDeg;
      cl = Math.max(0.28, 0.095 * (spec.stallDeg - spec.zeroLiftDeg) - overshoot * 0.11);
      cd = 0.14 + overshoot * 0.055;
    }

    const liftKn = (cl * dynamicPressure * wingAreaM2) / 1000;
    const dragKn = (cd * dynamicPressure * wingAreaM2) / 1000;
    const ldRatio = Math.abs(cd) > 0.0001 ? cl / cd : 0;

    const regime = isStalled
      ? "Stalled Flow"
      : isWarning
      ? "Stall Margin Low"
      : "Attached Laminar";

    return { rho, liftKn, dragKn, cl, cd, ldRatio, isStalled, isWarning, regime };
  }, [aoa, airspeedKts, altitudeFt, spec]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frameId = 0;
    let phase = 0;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 720;
      const height = canvas.clientHeight || 320;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#081526";
      ctx.fillRect(0, 0, width, height);

      // Wind tunnel subtle grid
      ctx.strokeStyle = "rgba(148,163,184,0.08)";
      ctx.lineWidth = 1;
      for (let gx = 40; gx < width; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 40; gy < height; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const cx = width * 0.48;
      const cy = height * 0.54;
      const chord = Math.min(260, width * 0.36);
      const aoaRad = (aoa * Math.PI) / 180;

      // Streamlines
      const numLines = 15;
      const spacing = height / (numLines + 1);
      for (let i = 1; i <= numLines; i++) {
        const y0 = i * spacing;
        const distFromMid = y0 - cy;
        const proximity = Math.exp(-(distFromMid * distFromMid) / (2 * 62 * 62));
        const isUpper = distFromMid < 0;

        ctx.beginPath();
        ctx.strokeStyle =
          physics.isStalled && isUpper && proximity > 0.25
            ? "rgba(245,158,11,0.58)"
            : isUpper && proximity > 0.25
            ? "rgba(56,189,248,0.68)"
            : "rgba(148,163,184,0.34)";
        ctx.lineWidth = proximity > 0.25 ? 1.6 : 1.1;

        for (let x = 0; x <= width; x += 8) {
          const dx = x - cx;
          const xInfluence = Math.exp(-(dx * dx) / (2 * (chord * 0.65) * (chord * 0.65)));
          const downwash = dx > -chord * 0.2 ? Math.min(1, (dx + chord * 0.2) / (chord * 1.4)) * aoa * 1.4 : 0;
          const deflection =
            (isUpper ? -1 : 1) * xInfluence * proximity * (22 + Math.abs(aoa) * 1.2) +
            downwash * proximity;

          let turbulence = 0;
          if (physics.isStalled && isUpper && dx > -chord * 0.15 && proximity > 0.2) {
            turbulence =
              Math.sin(x * 0.09 - phase * 2.1 + i * 1.4) *
              proximity *
              Math.min(26, (aoa - spec.stallDeg + 4) * 2.6);
          }

          const y = y0 + deflection + turbulence;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Moving flow particle dots along streamline
        const dotX = ((phase * (32 + airspeedKts * 0.09) + i * 67) % (width + 40)) - 20;
        const ddx = dotX - cx;
        const xInf = Math.exp(-(ddx * ddx) / (2 * (chord * 0.65) * (chord * 0.65)));
        const dw = ddx > -chord * 0.2 ? Math.min(1, (ddx + chord * 0.2) / (chord * 1.4)) * aoa * 1.4 : 0;
        const dotY =
          y0 +
          (isUpper ? -1 : 1) * xInf * proximity * (22 + Math.abs(aoa) * 1.2) +
          dw * proximity;
        ctx.fillStyle =
          physics.isStalled && isUpper && proximity > 0.25
            ? "rgba(251,191,36,0.9)"
            : "rgba(186,230,253,0.8)";
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw rotated airfoil body
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(aoaRad);

      ctx.beginPath();
      const steps = 60;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps; // 0 (LE) to 1 (TE)
        const x = (t - 0.35) * chord;
        const yt =
          5 *
          spec.thickness *
          chord *
          (0.2969 * Math.sqrt(t) -
            0.126 * t -
            0.3516 * t * t +
            0.2843 * t * t * t -
            0.1015 * t * t * t * t);
        const yc = spec.camber * chord * Math.sin(Math.PI * Math.pow(t, 0.82));
        if (s === 0) ctx.moveTo(x, -yc - yt);
        else ctx.lineTo(x, -yc - yt);
      }
      for (let s = steps; s >= 0; s--) {
        const t = s / steps;
        const x = (t - 0.35) * chord;
        const yt =
          5 *
          spec.thickness *
          chord *
          (0.2969 * Math.sqrt(t) -
            0.126 * t -
            0.3516 * t * t +
            0.2843 * t * t * t -
            0.1015 * t * t * t * t);
        const yc = spec.camber * chord * Math.sin(Math.PI * Math.pow(t, 0.82));
        ctx.lineTo(x, -yc + yt * 0.72);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(-chord * 0.35, -30, chord * 0.65, 30);
      grad.addColorStop(0, "#f8fafc");
      grad.addColorStop(0.5, "#cbd5e1");
      grad.addColorStop(1, "#64748b");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = physics.isStalled ? "#f59e0b" : "#38bdf8";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Chord line indicator
      ctx.strokeStyle = "rgba(15,23,42,0.45)";
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(-chord * 0.35, 0);
      ctx.lineTo(chord * 0.65, 0);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Lift & Drag Force Vectors
      const liftVec = Math.min(82, Math.max(8, physics.cl * 46));
      const dragVec = Math.min(72, Math.max(6, physics.cd * 180));

      // Lift arrow (upward)
      ctx.strokeStyle = "#38bdf8";
      ctx.fillStyle = "#38bdf8";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx, cy - liftVec);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - liftVec - 6);
      ctx.lineTo(cx - 5, cy - liftVec + 3);
      ctx.lineTo(cx + 5, cy - liftVec + 3);
      ctx.closePath();
      ctx.fill();
      ctx.font = "600 11px 'IBM Plex Mono', monospace";
      ctx.fillText("LIFT", cx + 9, cy - liftVec + 2);

      // Drag arrow (rightward)
      ctx.strokeStyle = "#f59e0b";
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + dragVec, cy);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx + dragVec + 6, cy);
      ctx.lineTo(cx + dragVec - 3, cy - 4.5);
      ctx.lineTo(cx + dragVec - 3, cy + 4.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillText("DRAG", cx + dragVec - 8, cy + 16);

      if (!prefersReduced) {
        phase += 0.055;
        frameId = window.requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [aoa, airspeedKts, spec, physics.isStalled, physics.cl, physics.cd]);

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="lg:col-span-4 p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#0b192c]">
                Airfoil Wind Tunnel
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Interactive educational aerodynamics model
              </p>
            </div>
            <button
              onClick={() => {
                setAirfoilId("naca2412");
                setAoa(6);
                setAirspeedKts(180);
                setAltitudeFt(10000);
              }}
              className="p-2 text-slate-500 hover:text-[#0b192c] hover:bg-slate-100 rounded-lg transition-colors"
              aria-label="Reset simulator parameters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600">
              Airfoil Profile
            </label>
            <div className="flex flex-col gap-1.5">
              {(Object.keys(AIRFOILS) as AirfoilId[]).map((id) => (
                <button
                  key={id}
                  onClick={() => setAirfoilId(id)}
                  className={`text-left px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    airfoilId === id
                      ? "bg-[#0b192c] text-white border-[#0b192c]"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {AIRFOILS[id].name}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-1">{spec.description}</p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-700">Angle of Attack (AoA)</span>
                <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                  {aoa.toFixed(1)}°
                </span>
              </div>
              <input
                type="range"
                min={-4}
                max={22}
                step={0.5}
                value={aoa}
                onChange={(e) => setAoa(Number(e.target.value))}
                className="w-full accent-[#0284c7]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-700">True Airspeed</span>
                <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                  {airspeedKts} kts
                </span>
              </div>
              <input
                type="range"
                min={80}
                max={520}
                step={10}
                value={airspeedKts}
                onChange={(e) => setAirspeedKts(Number(e.target.value))}
                className="w-full accent-[#0284c7]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-slate-700">Pressure Altitude</span>
                <span className="font-mono tabular-nums font-semibold text-[#0b192c]">
                  {altitudeFt.toLocaleString()} ft
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40000}
                step={1000}
                value={altitudeFt}
                onChange={(e) => setAltitudeFt(Number(e.target.value))}
                className="w-full accent-[#0284c7]"
              />
            </div>
          </div>
        </div>

        {/* Canvas + Readouts Column */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="flex items-center justify-between px-5 py-3 bg-[#081526] border-b border-white/10 text-xs font-mono">
            <span className="text-slate-300">
              {spec.name.toUpperCase()} · CRITICAL STALL {spec.stallDeg}°
            </span>
            <span
              className={
                physics.isStalled
                  ? "text-amber-400 font-semibold"
                  : physics.isWarning
                  ? "text-amber-300"
                  : "text-sky-300"
              }
            >
              {physics.isStalled ? "▲ " : "● "}
              {physics.regime}
            </span>
          </div>

          <div className="relative flex-1 min-h-[280px] lg:min-h-[320px] bg-[#081526]">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-200 border-t border-slate-200 bg-slate-50/70">
            <div className="p-4">
              <div className="text-[11px] font-medium text-slate-500">Lift Force</div>
              <div className="text-lg font-mono tabular-nums font-semibold text-[#0b192c] mt-0.5">
                {physics.liftKn.toFixed(1)}{" "}
                <span className="text-xs font-normal text-slate-500">kN</span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 mt-0.5">
                CL {physics.cl.toFixed(2)}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] font-medium text-slate-500">Drag Force</div>
              <div className="text-lg font-mono tabular-nums font-semibold text-[#0b192c] mt-0.5">
                {physics.dragKn.toFixed(1)}{" "}
                <span className="text-xs font-normal text-slate-500">kN</span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-slate-500 mt-0.5">
                CD {physics.cd.toFixed(3)}
              </div>
            </div>
            <div className="p-4">
              <div className="text-[11px] font-medium text-slate-500">Efficiency (L/D)</div>
              <div className="text-lg font-mono tabular-nums font-semibold text-[#0b192c] mt-0.5">
                {physics.ldRatio.toFixed(1)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Glide ratio</div>
            </div>
            <div className="p-4">
              <div className="text-[11px] font-medium text-slate-500">Air Density</div>
              <div className="text-lg font-mono tabular-nums font-semibold text-[#0b192c] mt-0.5">
                {physics.rho.toFixed(3)}{" "}
                <span className="text-xs font-normal text-slate-500">kg/m³</span>
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">ISA standard</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
