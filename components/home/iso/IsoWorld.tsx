"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { T, px, poly, C } from "./iso";

/* ---------- primitives ---------- */

function Box({
  x,
  y,
  z = 0,
  w,
  d,
  h,
  top = C.top,
  right = C.right,
  left = C.left,
}: {
  x: number;
  y: number;
  z?: number;
  w: number;
  d: number;
  h: number;
  top?: string;
  right?: string;
  left?: string;
}) {
  return (
    <g>
      <polygon
        points={poly([
          [x, y + d, z + h],
          [x + w, y + d, z + h],
          [x + w, y + d, z],
          [x, y + d, z],
        ])}
        fill={left}
      />
      <polygon
        points={poly([
          [x + w, y, z + h],
          [x + w, y + d, z + h],
          [x + w, y + d, z],
          [x + w, y, z],
        ])}
        fill={right}
      />
      <polygon
        points={poly([
          [x, y, z + h],
          [x + w, y, z + h],
          [x + w, y + d, z + h],
          [x, y + d, z + h],
        ])}
        fill={top}
      />
    </g>
  );
}

function Shadow({
  gx,
  gy,
  rx,
  ry,
}: {
  gx: number;
  gy: number;
  rx: number;
  ry?: number;
}) {
  const [cx, cy] = px(gx, gy, 0);
  return (
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry ?? rx * 0.5}
      fill={C.shadow}
      opacity={0.09}
      filter="url(#soft-blur)"
    />
  );
}

function Figure({
  gx,
  gy,
  tint = C.left,
  scarf,
}: {
  gx: number;
  gy: number;
  tint?: string;
  scarf?: boolean;
}) {
  const [cx, cy] = px(gx, gy, 0);
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={11} ry={5} fill={C.shadow} opacity={0.12} />
      <rect
        x={cx - 7}
        y={cy - 33}
        width={14}
        height={28}
        rx={7}
        fill={tint}
      />
      {scarf && (
        <rect x={cx - 7} y={cy - 30} width={14} height={4} fill={C.lime} />
      )}
      <circle cx={cx} cy={cy - 40} r={6.5} fill={tint} />
    </g>
  );
}

function Bush({ gx, gy, s = 1 }: { gx: number; gy: number; s?: number }) {
  const [cx, cy] = px(gx, gy, 0);
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={16 * s}
        ry={7 * s}
        fill={C.shadow}
        opacity={0.08}
      />
      <circle cx={cx - 6 * s} cy={cy - 10 * s} r={11 * s} fill={C.left} />
      <circle cx={cx + 6 * s} cy={cy - 12 * s} r={13 * s} fill={C.right} />
      <circle cx={cx + 1 * s} cy={cy - 19 * s} r={9 * s} fill={C.top} />
    </g>
  );
}

/* ---------- ground ---------- */

function Tiles() {
  const tiles = [];
  const L = 68; // rounded-diamond side length
  for (let gx = 0; gx < 14; gx++) {
    for (let gy = 0; gy < 14; gy++) {
      const [cx, cy] = px(gx + 0.5, gy + 0.5, 0);
      tiles.push(
        <rect
          key={`${gx}-${gy}`}
          x={-L / 2}
          y={-L / 2}
          width={L}
          height={L}
          rx={11}
          fill={C.tile}
          transform={`translate(${cx} ${cy}) scale(1 0.5) rotate(45)`}
        />,
      );
    }
  }
  return <g>{tiles}</g>;
}

/* ---------- landmarks ---------- */

function House() {
  // base at (2.5, 7.5), 2x2, h 1.1, gabled roof
  const x = 2.5;
  const y = 7.5;
  const w = 2;
  const d = 2;
  const h = 1.1;
  const o = 0.16; // roof overhang
  const rh = 0.75; // ridge rise
  return (
    <g>
      <Shadow gx={x + w / 2 + 0.3} gy={y + d / 2 + 0.3} rx={110} />
      <Box x={x} y={y} w={w} d={d} h={h} />
      {/* door on the +Y face, lime */}
      <polygon
        points={poly([
          [x + 0.8, y + d, 0.78],
          [x + 1.25, y + d, 0.78],
          [x + 1.25, y + d, 0],
          [x + 0.8, y + d, 0],
        ])}
        fill={C.lime}
      />
      {/* window on the +X face */}
      <polygon
        points={poly([
          [x + w, y + 0.5, 0.85],
          [x + w, y + 1.05, 0.85],
          [x + w, y + 1.05, 0.42],
          [x + w, y + 0.5, 0.42],
        ])}
        fill={C.window}
      />
      {/* roof: light back slope, dark front slope, right gable */}
      <polygon
        points={poly([
          [x - o, y - o, h],
          [x + w + o, y - o, h],
          [x + w + o, y + d / 2, h + rh],
          [x - o, y + d / 2, h + rh],
        ])}
        fill={C.top}
      />
      <polygon
        points={poly([
          [x - o, y + d / 2, h + rh],
          [x + w + o, y + d / 2, h + rh],
          [x + w + o, y + d + o, h],
          [x - o, y + d + o, h],
        ])}
        fill={C.dark}
      />
      <polygon
        points={poly([
          [x + w + o, y - o, h],
          [x + w + o, y + d + o, h],
          [x + w + o, y + d / 2, h + rh],
        ])}
        fill={C.right}
      />
      {/* chimney */}
      <Box x={x + 0.35} y={y + 0.35} z={h + 0.35} w={0.3} d={0.3} h={0.5} />
      {/* the client */}
      <Figure gx={x + 2.6} gy={y + 1.7} scarf />
    </g>
  );
}

function Office() {
  // plan administrator tower at (8.5, 3), 2.4x2.4, h 4
  const x = 8.5;
  const y = 3;
  const w = 2.4;
  const d = 2.4;
  const h = 4;
  const windowsRight = [];
  const windowsLeft = [];
  for (let f = 0; f < 5; f++) {
    const z0 = 0.55 + f * 0.68;
    for (let c = 0; c < 3; c++) {
      const a = y + 0.28 + c * 0.72;
      windowsRight.push(
        <polygon
          key={`r${f}-${c}`}
          points={poly([
            [x + w, a, z0 + 0.42],
            [x + w, a + 0.5, z0 + 0.42],
            [x + w, a + 0.5, z0],
            [x + w, a, z0],
          ])}
          fill={C.window}
          opacity={f % 2 === c % 2 ? 1 : 0.55}
        />,
      );
      const b = x + 0.28 + c * 0.72;
      windowsLeft.push(
        <polygon
          key={`l${f}-${c}`}
          points={poly([
            [b, y + d, z0 + 0.42],
            [b + 0.5, y + d, z0 + 0.42],
            [b + 0.5, y + d, z0],
            [b, y + d, z0],
          ])}
          fill={C.windowDark}
          opacity={f % 2 === c % 2 ? 0.9 : 0.5}
        />,
      );
    }
  }
  return (
    <g>
      <Shadow gx={x + w / 2 + 0.4} gy={y + d / 2 + 0.4} rx={130} />
      <Box x={x} y={y} w={w} d={d} h={h} />
      {windowsRight}
      {windowsLeft}
      {/* entrance canopy + lime door on +Y face */}
      <polygon
        points={poly([
          [x + 0.85, y + d, 0.62],
          [x + 1.55, y + d, 0.62],
          [x + 1.55, y + d, 0],
          [x + 0.85, y + d, 0],
        ])}
        fill={C.limeDeep}
      />
      <Box x={x + 0.7} y={y + d - 0.05} z={0.62} w={1} d={0.35} h={0.12} />
      {/* roof detail + antenna */}
      <Box x={x + 0.2} y={y + 0.2} z={h} w={0.8} d={0.8} h={0.25} />
      <Box
        x={x + 1.7}
        y={y + 1.7}
        z={h}
        w={0.12}
        d={0.12}
        h={0.9}
        top={C.dark}
        right={C.dark}
        left={C.dark}
      />
    </g>
  );
}

function SigningTable() {
  // table front-center, the two parties on either side
  const x = 7.6;
  const y = 8.0;
  const w = 1.5;
  const d = 0.85;
  const h = 0.52;
  const legW = 0.13;
  return (
    <g>
      <Shadow gx={x + w / 2} gy={y + d / 2} rx={85} />
      {/* legs */}
      <Box x={x + 0.08} y={y + d - legW - 0.08} w={legW} d={legW} h={h - 0.1} />
      <Box
        x={x + w - legW - 0.08}
        y={y + d - legW - 0.08}
        w={legW}
        d={legW}
        h={h - 0.1}
      />
      <Box
        x={x + w - legW - 0.08}
        y={y + 0.08}
        w={legW}
        d={legW}
        h={h - 0.1}
      />
      {/* top slab */}
      <Box x={x} y={y} z={h - 0.12} w={w} d={d} h={0.12} top={C.top} />
      {/* document on the table */}
      <polygon
        points={poly([
          [x + 0.45, y + 0.18, h + 0.012],
          [x + 1.05, y + 0.18, h + 0.012],
          [x + 1.05, y + 0.67, h + 0.012],
          [x + 0.45, y + 0.67, h + 0.012],
        ])}
        fill={C.white}
      />
      <polygon
        points={poly([
          [x + 0.55, y + 0.3, h + 0.013],
          [x + 0.95, y + 0.3, h + 0.013],
          [x + 0.95, y + 0.36, h + 0.013],
          [x + 0.55, y + 0.36, h + 0.013],
        ])}
        fill={C.dark}
      />
      <polygon
        points={poly([
          [x + 0.55, y + 0.46, h + 0.013],
          [x + 0.88, y + 0.46, h + 0.013],
          [x + 0.88, y + 0.52, h + 0.013],
          [x + 0.55, y + 0.52, h + 0.013],
        ])}
        fill={C.lime}
      />
      <Figure gx={x - 0.45} gy={y + 0.45} scarf />
      <Figure gx={x + w + 0.5} gy={y + 0.4} tint={C.dark} />
    </g>
  );
}

function Courthouse() {
  // at (10.4, 7.6), 3x2 podium, colonnade + pediment facing +Y (viewer-left)
  const x = 10.4;
  const y = 7.6;
  const w = 3;
  const d = 2;
  const podium = 0.35;
  const colH = 1.5;
  const entZ = podium + colH; // 1.85
  const cols = [0, 1, 2, 3].map((i) => {
    const cx = x + 0.28 + i * ((w - 0.56 - 0.22) / 3);
    return (
      <Box
        key={i}
        x={cx}
        y={y + d - 0.36}
        z={podium}
        w={0.22}
        d={0.22}
        h={colH}
      />
    );
  });
  return (
    <g>
      <Shadow gx={x + w / 2 + 0.3} gy={y + d / 2 + 0.5} rx={150} />
      {/* steps toward viewer */}
      <Box x={x + 0.45} y={y + d} w={w - 0.9} d={0.55} h={0.18} />
      <Box x={x + 0.25} y={y + d} w={w - 0.5} d={0.3} h={0.3} />
      {/* podium */}
      <Box x={x} y={y} w={w} d={d} h={podium} />
      {/* inner cella */}
      <Box
        x={x + 0.25}
        y={y + 0.2}
        z={podium}
        w={w - 0.5}
        d={d - 0.7}
        h={colH}
        top={C.right}
        right={C.left}
        left={C.dark}
      />
      {/* lime door on cella +Y face */}
      <polygon
        points={poly([
          [x + 1.25, y + d - 0.5, podium + 0.85],
          [x + 1.75, y + d - 0.5, podium + 0.85],
          [x + 1.75, y + d - 0.5, podium],
          [x + 1.25, y + d - 0.5, podium],
        ])}
        fill={C.limeDeep}
      />
      {cols}
      {/* entablature */}
      <Box
        x={x - 0.08}
        y={y - 0.08}
        z={entZ}
        w={w + 0.16}
        d={d + 0.16}
        h={0.28}
      />
      {/* roof slopes, ridge along depth */}
      <polygon
        points={poly([
          [x + w / 2, y - 0.08, entZ + 0.93],
          [x + w / 2, y + d + 0.08, entZ + 0.93],
          [x - 0.08, y + d + 0.08, entZ + 0.28],
          [x - 0.08, y - 0.08, entZ + 0.28],
        ])}
        fill={C.top}
      />
      <polygon
        points={poly([
          [x + w / 2, y - 0.08, entZ + 0.93],
          [x + w / 2, y + d + 0.08, entZ + 0.93],
          [x + w + 0.08, y + d + 0.08, entZ + 0.28],
          [x + w + 0.08, y - 0.08, entZ + 0.28],
        ])}
        fill={C.right}
      />
      {/* pediment triangle on +Y face */}
      <polygon
        points={poly([
          [x - 0.08, y + d + 0.08, entZ + 0.28],
          [x + w + 0.08, y + d + 0.08, entZ + 0.28],
          [x + w / 2, y + d + 0.08, entZ + 0.93],
        ])}
        fill={C.left}
      />
      {/* emblem */}
      <circle
        id="court-emblem"
        cx={px(x + w / 2, y + d + 0.08, entZ + 0.5)[0]}
        cy={px(x + w / 2, y + d + 0.08, entZ + 0.5)[1]}
        r={9}
        fill={C.lime}
      />
    </g>
  );
}

/* ---------- document packet ---------- */

function Packet() {
  const x = 5.0;
  const y = 7.5;
  const z = 1.2;
  const [bx, by] = px(x + 0.66, y + 0.06, z + 0.3);
  const [cx, cy] = px(x + 0.35, y + 0.25, z + 0.32);
  return (
    <g id="doc-packet">
      <Shadow gx={x + 0.35} gy={y + 0.25} rx={34} />
      <Box
        x={x}
        y={y}
        z={z}
        w={0.7}
        d={0.5}
        h={0.09}
        top={C.white}
        right="#e4eaf2"
        left="#d4dde9"
      />
      {/* page lines */}
      <polygon
        points={poly([
          [x + 0.12, y + 0.12, z + 0.095],
          [x + 0.58, y + 0.12, z + 0.095],
          [x + 0.58, y + 0.18, z + 0.095],
          [x + 0.12, y + 0.18, z + 0.095],
        ])}
        fill={C.dark}
      />
      <polygon
        points={poly([
          [x + 0.12, y + 0.26, z + 0.095],
          [x + 0.5, y + 0.26, z + 0.095],
          [x + 0.5, y + 0.32, z + 0.095],
          [x + 0.12, y + 0.32, z + 0.095],
        ])}
        fill={C.dark}
        opacity={0.6}
      />
      {/* lime clip */}
      <polygon
        points={poly([
          [x + 0.12, y + 0.4, z + 0.095],
          [x + 0.34, y + 0.4, z + 0.095],
          [x + 0.34, y + 0.46, z + 0.095],
          [x + 0.12, y + 0.46, z + 0.095],
        ])}
        fill={C.lime}
      />
      {/* signature squiggle (drawn at step 04) */}
      <path
        id="packet-sig"
        d={`M ${px(x + 0.14, y + 0.38, z + 0.1).join(" ")}
            Q ${px(x + 0.26, y + 0.28, z + 0.1).join(" ")} ${px(x + 0.36, y + 0.38, z + 0.1).join(" ")}
            Q ${px(x + 0.46, y + 0.46, z + 0.1).join(" ")} ${px(x + 0.56, y + 0.36, z + 0.1).join(" ")}`}
        fill="none"
        stroke={C.limeDeep}
        strokeWidth={3.5}
        strokeLinecap="round"
        opacity={0}
      />
      {/* pre-approved badge (step 03) */}
      <g id="packet-badge" opacity={0}>
        <circle cx={bx} cy={by} r={13} fill={C.lime} />
        <path
          d={`M ${bx - 5.5} ${by} l 4 4.5 l 7 -8`}
          fill="none"
          stroke="#fff"
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* court seal (step 05) */}
      <g id="packet-seal" opacity={0}>
        <circle
          cx={cx}
          cy={cy}
          r={17}
          fill="none"
          stroke={C.limeDeep}
          strokeWidth={3.5}
        />
        <circle cx={cx} cy={cy} r={8} fill="none" stroke={C.limeDeep} strokeWidth={2} />
      </g>
    </g>
  );
}

function PacketCopy() {
  // duplicate copy that splits off to the plan admin at step 06
  const x = 12.0;
  const y = 8.8;
  const z = 0.6;
  return (
    <g id="packet-copy" opacity={0}>
      <Box
        x={x}
        y={y}
        z={z}
        w={0.55}
        d={0.4}
        h={0.08}
        top={C.white}
        right="#e4eaf2"
        left="#d4dde9"
      />
      <polygon
        points={poly([
          [x + 0.1, y + 0.1, z + 0.085],
          [x + 0.45, y + 0.1, z + 0.085],
          [x + 0.45, y + 0.16, z + 0.085],
          [x + 0.1, y + 0.16, z + 0.085],
        ])}
        fill={C.dark}
      />
      <polygon
        points={poly([
          [x + 0.1, y + 0.24, z + 0.085],
          [x + 0.32, y + 0.24, z + 0.085],
          [x + 0.32, y + 0.3, z + 0.085],
          [x + 0.1, y + 0.3, z + 0.085],
        ])}
        fill={C.lime}
      />
    </g>
  );
}

/* ---------- routes ---------- */

function routeD(points: [number, number, number?][]): string {
  return points
    .map((p, i) => {
      const [sx, sy] = px(p[0], p[1], p[2] ?? 0.06);
      return `${i === 0 ? "M" : "L"}${sx} ${sy}`;
    })
    .join(" ");
}

const ROUTES: { id: string; d: string }[] = [
  // house -> office (draft sent for pre-approval), and back
  {
    id: "route-send",
    d: routeD([
      [4.6, 8.2],
      [6.2, 8.2],
      [6.2, 5.4],
      [9.6, 5.4],
    ]),
  },
  // house -> signing table
  {
    id: "route-sign",
    d: routeD([
      [4.0, 9.6],
      [4.0, 10.3],
      [8.3, 10.3],
      [8.3, 9.0],
    ]),
  },
  // signing table -> courthouse
  {
    id: "route-court",
    d: routeD([
      [9.0, 9.0],
      [9.0, 10.4],
      [11.9, 10.4],
    ]),
  },
  // courthouse -> home (conformed copy)
  {
    id: "route-copy-home",
    d: routeD([
      [12.6, 10.3],
      [12.6, 11.4],
      [3.0, 11.4],
      [3.0, 9.7],
    ]),
  },
  // courthouse -> plan admin (conformed copy)
  {
    id: "route-copy-admin",
    d: routeD([
      [13.6, 7.2],
      [13.6, 4.6],
      [11.2, 4.6],
    ]),
  },
];

/* ---------- world ---------- */

export default function IsoWorld() {
  const parallaxRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    // idle float on the packet
    const float = gsap.to("#packet-float", {
      y: -10,
      duration: 2.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    });

    // gentle parallax drift
    const xTo = gsap.quickTo(parallaxRef.current, "x", {
      duration: 0.9,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(parallaxRef.current, "y", {
      duration: 0.9,
      ease: "power3.out",
    });
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      xTo(nx * -14);
      yTo(ny * -8);
    };
    window.addEventListener("mousemove", onMove);

    return () => {
      float.kill();
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <svg
      viewBox="0 170 1600 820"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden
    >
      <defs>
        <filter id="soft-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <g ref={parallaxRef}>
        <g id="world-camera">
          <Tiles />

          {/* routes (faint dotted tracks) */}
          <g
            fill="none"
            stroke="#93a8c6"
            strokeWidth={5}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0.1 14"
            opacity={0.65}
            className="path-march"
          >
            {ROUTES.map((r) => (
              <path key={r.id} id={r.id} d={r.d} />
            ))}
          </g>

          {/* lit overlays, drawn along as the packet travels */}
          <g
            fill="none"
            stroke={C.lime}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.85}
          >
            {ROUTES.map((r) => (
              <path key={`${r.id}-lit`} id={`${r.id}-lit`} d={r.d} />
            ))}
          </g>

          {/* back to front */}
          <House />
          <Office />
          <SigningTable />
          <Bush gx={1.3} gy={4.2} />
          <Bush gx={12.9} gy={2.2} s={0.8} />
          <Courthouse />
          <Bush gx={8.6} gy={11.8} s={1.1} />
          <Bush gx={1.8} gy={11.4} s={0.9} />
          {/* packet drawn last so it always rides above the world */}
          <g id="packet-move">
            <g id="packet-float">
              <Packet />
            </g>
          </g>
          <PacketCopy />
        </g>
      </g>
    </svg>
  );
}
