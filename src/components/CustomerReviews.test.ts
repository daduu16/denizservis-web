import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CustomerReviews } from "./CustomerReviews";
import { customerReviewCapacity, customerReviews, customerReviewSlots } from "../data/customer-reviews";
import en from "../i18n/en.json";
import ru from "../i18n/ru.json";

describe("owner-supplied customer reviews", () => {
  it("reserves eighteen slots but publishes only the two supplied testimonials", () => {
    expect(customerReviewCapacity).toBe(18);
    expect(customerReviewSlots).toHaveLength(18);
    expect(customerReviewSlots.filter(review => review === null)).toHaveLength(16);
    expect(customerReviews.map(review => review.name)).toEqual(["Sevinc Osmanova", "İlqar Musayev"]);
    expect(new Set(customerReviews.map(review => review.id)).size).toBe(customerReviews.length);
  });

  it("renders accessible static quotes without invented stars, verification, dates or review schema", () => {
    const html = renderToStaticMarkup(createElement(CustomerReviews));
    expect(html).toContain('aria-labelledby="customer-reviews-title"');
    expect(html).toContain('<h2 id="customer-reviews-title">Müştəri rəyləri</h2>');
    expect(html.match(/<blockquote>/g)).toHaveLength(2);
    expect(html.match(/<figcaption>/g)).toHaveLength(2);
    for (const review of customerReviews) {
      expect(html).toContain(review.text);
      expect(html).toContain(`<cite>${review.name}</cite>`);
      expect(html).toContain(review.initials);
    }
    for (const invented of ["18 rəy", "5.0", "5/5", "Təsdiqlənmiş", "Google", "AggregateRating", "ratingValue", "reviewCount", "datePublished", "application/ld+json"]) expect(html).not.toContain(invented);
    expect(html).toContain('href="https://wa.me/994705522021"');
    expect(html).toContain('rel="noopener noreferrer"');
    expect(readFileSync("src/app/page.tsx", "utf8")).toContain("<CustomerReviews />");
  });

  it("translates the section and supplied quotes without changing customer names", () => {
    const messages = ["Sizin təcrübəniz", "Müştəri rəyləri", "Bizimlə paylaşılan xidmət təəssüratları.", "Rəyinizi paylaşın", "Müştəri rəyi", ...customerReviews.map(review => review.text)];
    for (const dictionary of [en, ru]) for (const message of messages) expect((dictionary as Record<string, string>)[message], message).toBeTruthy();
    const source = readFileSync("src/components/CustomerReviews.tsx", "utf8");
    expect(source).toContain("<cite>{review.name}</cite>");
    expect(source).not.toContain('"use client"');
  });
});
