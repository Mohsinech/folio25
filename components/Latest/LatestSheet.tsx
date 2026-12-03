"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { projects } from "@/app/data";
import sheet from "@/components/Contact/contact.module.css";
import styles from "./latest.module.css";

/** "Latest project" panel: same slide-up sheet as contact and about, showing the newest project. */
export default function LatestSheet({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const project = projects[0];
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  // Lock page scroll, start at the top, focus Close, restore focus afterwards.
  useEffect(() => {
    if (!isOpen) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    bodyRef.current?.scrollTo({ top: 0 });
    const id = setTimeout(() => ref.current?.querySelector<HTMLElement>("[data-close]")?.focus(), 60);
    return () => {
      clearTimeout(id);
      html.style.overflow = prev;
      lastFocus.current?.focus?.();
    };
  }, [isOpen]);

  // Escape closes; Tab stays inside the panel.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !ref.current) return;
      const f = [...ref.current.querySelectorAll<HTMLElement>("button, a[href]")].filter(
        (el) => el.offsetParent !== null && el.tabIndex !== -1,
      );
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <>
      <div className={sheet.scrim} data-open={isOpen} onClick={onClose} aria-hidden="true" data-lenis-prevent />
      <section
        ref={ref}
        className={sheet.sheet}
        data-open={isOpen}
        role="dialog"
        aria-modal="true"
        aria-labelledby="latest-title"
        inert={!isOpen}
      >
        <div className={sheet.bar}>
          <p className={sheet.label}>Latest project</p>
          <button type="button" className={sheet.close} onClick={onClose} data-close>
            Close
          </button>
        </div>

        <div className={sheet.body} ref={bodyRef} data-lenis-prevent>
          <div className={sheet.intro}>
            <h2 id="latest-title">{project.title.toLowerCase()}</h2>
            <div className={sheet.aside}>
              <p>{project.year}</p>
            </div>
          </div>

          <div className={styles.cover}>
            <div className={styles.shot}>
              <Image src={project.image.src} alt={project.image.alt} fill sizes="(max-width: 980px) 100vw, 900px" quality={100} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
