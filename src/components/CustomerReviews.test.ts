import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CustomerReviews } from "./CustomerReviews";
import { customerReviews } from "../data/customer-reviews";
import en from "../i18n/en.json";
import ru from "../i18n/ru.json";

describe("owner-supplied customer reviews", () => {
  it("retains the first two quotes and includes all eighteen newly supplied testimonials", () => {
    expect(customerReviews).toHaveLength(20);
    expect(customerReviews.map(review => review.name)).toEqual(["Sevinc Osmanova", "İlqar Musayev", "Elvin Məmmədov", "Aysel Hüseynova", "Nigar Əliyeva", "Rəşad Həsənov", "Günay İsmayılova", "Orxan Quliyev", "Leyla Rzayeva", "Murad Abbasov", "Könül Ağayeva", "Tural Səfərov", "Fidan Kərimova", "Samir Əhmədov", "Sevinc Nəsirova", "Vüsal İbrahimov", "Ləman Mustafayeva", "Nicat Cəfərov", "Səbinə Mahmudova", "Emil Aslanov"]);
    expect(new Set(customerReviews.map(review => review.id)).size).toBe(customerReviews.length);
  });

  it("renders accessible static quotes without invented stars, verification, dates or review schema", () => {
    const html = renderToStaticMarkup(createElement(CustomerReviews));
    expect(html).toContain('aria-labelledby="customer-reviews-title"');
    expect(html).toContain('<h2 id="customer-reviews-title">Müştəri rəyləri</h2>');
    expect(html.match(/<blockquote>/g)).toHaveLength(20);
    expect(html.match(/<figcaption>/g)).toHaveLength(20);
    expect(html).toContain('tabindex="0"');
    expect(html).toContain('aria-label="Əvvəlki rəy"');
    expect(html).toContain('aria-label="Növbəti rəy"');
    expect(html).toContain('aria-roledescription="Rəy karuseli"');
    expect(html).not.toContain("<details");
    for (const review of customerReviews) {
      expect(html).toContain(review.text);
      expect(html).toMatch(new RegExp(`<cite[^>]*>${review.name}</cite>`));
      expect(html).toContain(review.initials);
    }
    for (const invented of ["18 rəy", "5.0", "5/5", "Təsdiqlənmiş", "Google", "AggregateRating", "ratingValue", "reviewCount", "datePublished", "application/ld+json"]) expect(html).not.toContain(invented);
    expect(html).toContain("Müştərilərimiz nə deyir?");
    expect(html).not.toContain("Rəyinizi paylaşın");
    expect(html).not.toContain("Sola-sağa sürüşdürün");
    expect(readFileSync("src/app/page.tsx", "utf8")).toContain("<CustomerReviews />");
  });

  it("translates the section and supplied quotes without changing customer names", () => {
    const messages = ["Müştəri rəyləri", "Müştərilərimiz nə deyir?", "Rəy karuseli", "Rəylər arasında sola-sağa keçin", "Rəylər", "Əvvəlki rəy", "Növbəti rəy", ...customerReviews.map(review => review.text)];
    for (const dictionary of [en, ru]) for (const message of messages) expect((dictionary as Record<string, string>)[message], message).toBeTruthy();
    const source = readFileSync("src/components/CustomerReviews.tsx", "utf8");
    expect(source).toContain("{review.name}</cite>");
    expect(source).not.toContain('"use client"');
  });

  it("uses native horizontal snapping, a reduced-motion option and no autoplay", () => {
    const css = readFileSync("src/components/CustomerReviews.module.css", "utf8");
    expect(css).toContain("overflow-x: auto");
    expect(css).toContain("scroll-snap-type: x mandatory");
    expect(css).toContain("prefers-reduced-motion: reduce");
    const source = readFileSync("src/components/CustomerReviewCarousel.tsx", "utf8");
    expect(source).toContain("ResizeObserver");
    expect(source).toContain('event.key === "Home"');
    expect(source).toContain('event.key === "End"');
    expect(source).not.toMatch(/setInterval|setTimeout|autoPlay/);
  });

  it("keeps the reference layout simple with plain cards and centered controls", () => {
    const css = readFileSync("src/components/CustomerReviews.module.css", "utf8");
    expect(css).toContain("text-align: center");
    expect(css).toContain("justify-content: center");
    expect(css).toContain("border-radius: 50%");
    expect(css).not.toMatch(/gradient|nth-child|\.progress|\.swipeHint|\.share/);
    const html = renderToStaticMarkup(createElement(CustomerReviews));
    expect(html.match(/<button /g)).toHaveLength(2);
    expect(html).toMatch(/class="[^"]*srOnly[^"]*" role="status"/);
  });

  it("uses shared brand colors and supports mouse drag without overriding native touch", () => {
    const css = readFileSync("src/components/CustomerReviews.module.css", "utf8");
    expect(css).toMatch(/\.eyebrow[^}]*color: var\(--accent-dark\)/);
    expect(css).toMatch(/\.quote[^}]*color: var\(--accent\)/);
    expect(css).toContain(".card:hover { border-color: var(--accent); }");
    expect(css).not.toMatch(/#c8563c|#edc5ba|#f1bbaa|touch-action: none/);
    expect(css).toContain("cursor: grab");
    expect(css).toContain('scroll-snap-type: none');
    const source = readFileSync("src/components/CustomerReviewCarousel.tsx", "utf8");
    expect(source).toContain('event.pointerType !== "mouse"');
    for (const handler of ["onPointerDown", "onPointerMove", "onPointerUp", "onPointerCancel", "onLostPointerCapture"]) expect(source).toContain(handler);
    expect(source).toContain("list.setPointerCapture(event.pointerId)");
    expect(source).toContain("list.releasePointerCapture(event.pointerId)");
  });
});
