"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import Hero from "./Hero";
import IsoWorld from "./iso/IsoWorld";
import { px } from "./iso/iso";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const STEPS = [
  {
    title: "Tell us about your case",
    desc: "Guided questions capture your plan, key dates, and both parties. Your answers become a court-ready draft in moments.",
  },
  {
    title: "Sent for pre-approval",
    desc: "Your draft goes to the plan administrator—CalPERS, CalSTRS, LACERA, and more—for review before anyone signs.",
  },
  {
    title: "Returned pre-approved",
    desc: "The plan confirms the language divides the benefit exactly as your judgment requires. No rejection cycles, no guesswork.",
  },
  {
    title: "Sign the order",
    desc: "You and your former spouse sign the approved order. Plan-appropriate language means no back-and-forth.",
  },
  {
    title: "Filed with the court",
    desc: "The signed order goes to the judge for signature and filing—on your timeline, with your court's procedures.",
  },
  {
    title: "Copies to everyone",
    desc: "Conformed copies return to both parties and the plan administrator. The division is locked in and enforceable.",
  },
];

// viewBox is "0 170 1600 820"
const VB = { x: 0, y: 170, w: 1600, h: 820 };

/** Camera transform that places world point (gx,gy,gz) at viewport anchor (ax,ay) at the given zoom. */
function cam(
  gx: number,
  gy: number,
  gz: number,
  zoom: number,
  ax = 0.6,
  ay = 0.52,
) {
  const [sx, sy] = px(gx, gy, gz);
  return {
    k: zoom,
    x: VB.x + VB.w * ax - zoom * sx,
    y: VB.y + VB.h * ay - zoom * sy,
  };
}

export default function ScrollStory() {
  const processRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      {
        isMobile: "(max-width: 767px)",
        isDesktop: "(min-width: 768px)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (ctx) => {
        const { isMobile, reduce } = ctx.conditions as {
          isMobile: boolean;
          reduce: boolean;
        };
        // mobile: land focus points higher & center, zoom out a touch
        const AX = isMobile ? 0.5 : 0.6;
        const AY = isMobile ? 0.38 : 0.52;
        const Z = isMobile ? 0.82 : 1;

        // camera proxy: GSAP's svgOrigin/bbox handling is unreliable for a
        // viewBox-offset group, so we write the transform attribute directly
        const camEl = document.getElementById("world-camera")!;
        const camera = {
          ...cam(7, 7, 0, 0.96 * Z, 0.5, isMobile ? 0.5 : 0.68),
        }; // hero framing
        const applyCam = () => {
          camEl.setAttribute(
            "transform",
            `translate(${camera.x} ${camera.y}) scale(${camera.k})`,
          );
        };
        applyCam();

        if (reduce) {
          // static mode: overview camera, journey shown completed,
          // step list still tracks scroll position
          Object.assign(camera, cam(7.3, 7.4, 0.4, 1.0 * Z, 0.5, 0.55));
          applyCam();
          gsap.set(["#packet-badge", "#packet-seal", "#packet-copy"], {
            opacity: 1,
          });
          gsap.set("#packet-sig", { opacity: 1 });
          ScrollTrigger.create({
            trigger: processRef.current,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              setActive(
                self.progress <= 0
                  ? -1
                  : Math.min(5, Math.floor(self.progress * 6)),
              );
            },
            onLeaveBack: () => setActive(-1),
          });
          return;
        }

      // prepare lit overlays for draw-along
      const litIds = [
        "route-send-lit",
        "route-sign-lit",
        "route-court-lit",
        "route-copy-home-lit",
        "route-copy-admin-lit",
      ];
      for (const id of litIds) {
        const el = document.getElementById(id) as unknown as SVGPathElement;
        if (!el) continue;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      }
      const sig = document.getElementById(
        "packet-sig",
      ) as unknown as SVGPathElement;
      if (sig) {
        const len = sig.getTotalLength();
        gsap.set(sig, { strokeDasharray: len, strokeDashoffset: len });
      }

      const path = (route: string, reverse = false) => ({
        motionPath: {
          path: `#${route}`,
          align: `#${route}`,
          alignOrigin: [0.5, 0.62] as [number, number],
          start: reverse ? 1 : 0,
          end: reverse ? 0 : 1,
        },
      });

      const tl = gsap.timeline({
        defaults: { ease: "none", onUpdate: applyCam },
        scrollTrigger: {
          trigger: processRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          onUpdate: (self) => {
            setActive(
              self.progress <= 0
                ? -1
                : Math.min(5, Math.floor(self.progress * 6)),
            );
          },
          onLeaveBack: () => setActive(-1),
        },
      });
      // 01 — intake at the house
      tl.to(camera, { ...cam(3.6, 8.4, 0.9, 1.8 * Z, AX, AY), duration: 0.55 }, 0)
        .to(
          "#packet-float",
          { keyframes: [{ scale: 1.18 }, { scale: 1 }], duration: 0.4 },
          0.3,
        )

        // 02 — draft flies to the plan administrator
        .to(camera, { ...cam(9.7, 4.3, 1.9, 1.5 * Z, AX, AY), duration: 0.6 }, 1.0)
        .to("#packet-move", { ...path("route-send"), duration: 0.75 }, 1.05)
        .to("#route-send-lit", { strokeDashoffset: 0, duration: 0.75 }, 1.05)

        // 03 — returned pre-approved
        .to(camera, { ...cam(4.4, 8.2, 0.9, 1.65 * Z, AX, AY), duration: 0.6 }, 2.0)
        .to(
          "#packet-move",
          { ...path("route-send", true), duration: 0.7 },
          2.05,
        )
        .fromTo(
          "#packet-badge",
          { opacity: 0, scale: 0, transformOrigin: "center" },
          { opacity: 1, scale: 1, duration: 0.15, ease: "back.out(2)" },
          2.8,
        )

        // 04 — the parties sign
        .to(camera, { ...cam(8.35, 8.45, 0.5, 2.1 * Z, AX, AY), duration: 0.6 }, 3.0)
        .to("#packet-move", { ...path("route-sign"), duration: 0.55 }, 3.05)
        .to("#route-sign-lit", { strokeDashoffset: 0, duration: 0.55 }, 3.05)
        .to("#packet-sig", { opacity: 1, duration: 0.03 }, 3.62)
        .to("#packet-sig", { strokeDashoffset: 0, duration: 0.3 }, 3.65)

        // 05 — filed with the court
        .to(camera, { ...cam(11.9, 8.8, 1.3, 1.7 * Z, AX, AY), duration: 0.6 }, 4.0)
        .to("#packet-move", { ...path("route-court"), duration: 0.6 }, 4.05)
        .to("#route-court-lit", { strokeDashoffset: 0, duration: 0.6 }, 4.05)
        .fromTo(
          "#packet-seal",
          { opacity: 0, scale: 2.2, transformOrigin: "center" },
          { opacity: 1, scale: 1, duration: 0.14, ease: "power3.in" },
          4.72,
        )
        .to(
          "#court-emblem",
          {
            keyframes: [{ scale: 1.5 }, { scale: 1 }],
            transformOrigin: "center",
            duration: 0.25,
          },
          4.72,
        )

        // 06 — conformed copies to everyone
        .to(
          camera,
          {
            ...cam(7.3, 7.4, 0.4, 1.0 * Z, isMobile ? 0.5 : 0.55, isMobile ? 0.42 : 0.55),
            duration: 0.85,
          },
          5.0,
        )
        .to(
          "#packet-move",
          { ...path("route-copy-home"), duration: 0.8 },
          5.1,
        )
        .to(
          "#route-copy-home-lit",
          { strokeDashoffset: 0, duration: 0.8 },
          5.1,
        )
        .to("#packet-copy", { opacity: 1, duration: 0.06 }, 5.04)
        .to(
          "#packet-copy",
          { ...path("route-copy-admin"), duration: 0.7 },
          5.12,
        )
        .to(
          "#route-copy-admin-lit",
          { strokeDashoffset: 0, duration: 0.7 },
          5.12,
        )
        // pad to exactly 6 so scroll sixths align with step labels
        .set({}, {}, 6);
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <div className="relative">
      {/* sticky world backdrop */}
      <div className="pointer-events-none sticky top-0 h-screen w-full overflow-hidden">
        <IsoWorld />
      </div>

      {/* content scrolls over the world */}
      <div className="relative z-10 -mt-[100vh]">
        <Hero />

        <section ref={processRef} id="process" className="relative h-[600vh]">
          <div className="sticky top-0 flex h-screen items-end pb-10 md:items-center md:pb-0">
            {/* soft scrim behind the step list */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[55%] md:hidden"
              style={{
                background:
                  "linear-gradient(to top, rgba(223,230,240,0.95) 40%, rgba(223,230,240,0) 100%)",
              }}
            />
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 hidden w-[58%] max-w-2xl md:block"
              style={{
                background:
                  "linear-gradient(to right, rgba(223,230,240,0.92) 35%, rgba(223,230,240,0) 100%)",
              }}
            />

            <ol className="relative ml-6 max-w-md md:ml-14 lg:ml-20">
              <li className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
                How it works — follow your order
              </li>
              {STEPS.map((s, i) => {
                const on = active === i;
                return (
                  <li key={s.title} className="py-1.5">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`grid h-7 w-9 shrink-0 place-items-center rounded-md text-[11px] font-bold transition-all duration-300 ${
                          on
                            ? "bg-white text-ink shadow-md"
                            : "bg-transparent text-ink-faint"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-display transition-all duration-300 ${
                            on
                              ? "text-xl font-semibold text-ink md:text-2xl"
                              : "text-xs font-semibold text-ink-muted"
                          }`}
                        >
                          {s.title}
                        </h3>
                        <div
                          className={`grid transition-all duration-300 ${
                            on
                              ? "mt-2 grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <p className="overflow-hidden border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink-muted">
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      </div>
    </div>
  );
}
