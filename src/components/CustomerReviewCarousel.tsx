"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { T, useLanguage } from "./LanguageProvider";
import styles from "./CustomerReviews.module.css";

export function CustomerReviewCarousel({ children, total }: { children: ReactNode; total: number }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ pointerId: number; startX: number; scrollLeft: number; moved: boolean } | null>(null);
  const { t } = useLanguage();
  const [position, setPosition] = useState({ first: 1, last: 1, previous: false, next: total > 1 });

  useEffect(() => {
    const list = track.current;
    if (!list) return;
    const update = () => {
      const card = list.firstElementChild as HTMLElement | null;
      if (!card) return;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const step = card.getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.floor((list.clientWidth + gap + 1) / step));
      const first = Math.min(total, Math.round(Math.max(0, list.scrollLeft) / step) + 1);
      const next = list.scrollLeft < list.scrollWidth - list.clientWidth - 2;
      const last = next ? Math.min(total, first + visible - 1) : total;
      setPosition(current => current.first === first && current.last === last && current.previous === (list.scrollLeft > 2) && current.next === next
        ? current : { first, last, previous: list.scrollLeft > 2, next });
    };
    update();
    list.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(list);
    return () => { list.removeEventListener("scroll", update); observer.disconnect(); };
  }, [total]);

  const move = (direction: -1 | 1) => {
    const list = track.current;
    const card = list?.firstElementChild as HTMLElement | null;
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  const startDrag = (event: PointerEvent<HTMLUListElement>) => {
    // Touch keeps its native horizontal swipe and vertical page scrolling.
    if (event.pointerType !== "mouse" || event.button !== 0 || !event.isPrimary) return;
    if ((event.target as Element).closest("a, button, input, textarea, select")) return;
    const list = event.currentTarget;
    event.preventDefault();
    drag.current = { pointerId: event.pointerId, startX: event.clientX, scrollLeft: list.scrollLeft, moved: false };
    list.setPointerCapture(event.pointerId);
  };

  const updateDrag = (event: PointerEvent<HTMLUListElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const distance = event.clientX - active.startX;
    if (!active.moved && Math.abs(distance) < 5) return;
    active.moved = true;
    event.currentTarget.dataset.dragging = "true";
    event.currentTarget.scrollLeft = active.scrollLeft - distance;
    event.preventDefault();
  };

  const finishDrag = (event: PointerEvent<HTMLUListElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    const list = event.currentTarget;
    drag.current = null;
    const card = list.firstElementChild as HTMLElement | null;
    const step = card ? card.getBoundingClientRect().width + (parseFloat(getComputedStyle(list).columnGap) || 0) : 1;
    const left = Math.min(list.scrollWidth - list.clientWidth, Math.max(0, Math.round(list.scrollLeft / step) * step));
    delete list.dataset.dragging;
    if (list.hasPointerCapture(event.pointerId)) list.releasePointerCapture(event.pointerId);
    if (active.moved) list.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return <div className={styles.carousel} role="group" aria-roledescription={t("Rəy karuseli")} aria-label={t("Müştəri rəyləri")}>
    <ul ref={track} className={styles.track} tabIndex={0} aria-label={t("Rəylər arasında sola-sağa keçin")}
      onPointerDown={startDrag} onPointerMove={updateDrag} onPointerUp={finishDrag} onPointerCancel={finishDrag} onLostPointerCapture={finishDrag}
      onKeyDown={event => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); move(event.key === "ArrowLeft" ? -1 : 1); }
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        track.current?.scrollTo({ left: event.key === "Home" ? 0 : track.current.scrollWidth, behavior: "auto" });
      }
    }}>{children}</ul>
    <div className={styles.navigation}>
      <span className={styles.srOnly} role="status" aria-live="polite" aria-atomic="true"><T>Rəylər</T> {position.first}{position.last !== position.first && `–${position.last}`} / {total}</span>
      <div className={styles.arrows}>
        <button type="button" onClick={() => move(-1)} disabled={!position.previous} aria-label={t("Əvvəlki rəy")}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" onClick={() => move(1)} disabled={!position.next} aria-label={t("Növbəti rəy")}><ChevronRight size={22} aria-hidden="true" /></button>
      </div>
    </div>
  </div>;
}
