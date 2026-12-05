"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { ProjectInfo } from "@/app/data";
import styles from "./home.module.css";
import Link from "next/link";

/**
 * Endless horizontal strip of project images. Drag, scroll or use the arrow
 * keys; it glides with momentum and loops by keeping the view inside the
 * middle of three identical copies.
 */
export default function HomeGallery({ projects }: { projects: ProjectInfo[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const strip = stripRef.current;
    if (!wrap || !strip) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let setW = strip.scrollWidth / 3;
    let x = -setW;
    let target = -setW;
    let down = false;
    let startX = 0;
    let startT = 0;
    let lastX = 0;
    let vel = 0;
    let raf = 0;

    const ro = new ResizeObserver(() => {
      const ratio = (x % setW) / setW || 0;
      setW = strip.scrollWidth / 3;
      x = target = -setW + ratio * setW;
    });
    ro.observe(strip);

    const onDown = (e: PointerEvent) => {
      down = true;
      startX = lastX = e.clientX;
      startT = target;
      vel = 0;
      wrap.dataset.dragging = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      vel = e.clientX - lastX;
      lastX = e.clientX;
      target = startT + dx * 1.2;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      wrap.dataset.dragging = "false";
      target += vel * 14;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      target -=
        (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 1.1;
    };
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, [role='dialog']")) return;
      if (e.key === "ArrowRight") target -= 320;
      if (e.key === "ArrowLeft") target += 320;
    };

    wrap.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    wrap.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);

    const loop = () => {
      x += (target - x) * (reduced ? 1 : 0.085);
      if (x > 0) {
        x -= setW;
        target -= setW;
      }
      if (x < -2 * setW) {
        x += setW;
        target += setW;
      }
      strip.style.transform = `translate3d(${x}px, 0, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      wrap.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={styles.stripWrap}
      data-dragging="false"
      data-lenis-prevent
      aria-label="Selected work"
      role="region"
    >
      <div ref={stripRef} className={styles.strip}>
        {[0, 1, 2].map((copy) =>
          projects.map((project, i) => (
            <article
              key={`${copy}-${i}`}
              className={styles.tile}
              aria-hidden={copy !== 1 || undefined}
            >
              <span className={styles.label}>
                <span>{project.title}</span>
                <span>{project.year}</span>
              </span>
              <span className={styles.frame}>
                {project.url ? (
                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.projectLink}
                    tabIndex={copy === 1 ? undefined : -1}
                  >
                    <Image
                      src={project.image.src}
                      alt={copy === 1 ? project.image.alt : ""}
                      fill
                      sizes="(max-width: 600px) 86vw, 680px"
                      quality={100}
                      priority={copy === 1 && i < 4}
                    />
                  </Link>
                ) : (
                  <Image
                    src={project.image.src}
                    alt={copy === 1 ? project.image.alt : ""}
                    fill
                    sizes="(max-width: 600px) 86vw, 680px"
                    quality={100}
                    priority={copy === 1 && i < 4}
                  />
                )}
              </span>
            </article>
          )),
        )}
      </div>
    </div>
  );
}
