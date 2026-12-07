import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ServiceReading } from "./ServiceReading";
import { blogPosts, blogPath } from "../data/blog";

describe("contextual service reading", () => {
  it.each(["Qabyuyan", "Paltaryuyan"] as const)("links to published %s guides in static HTML", appliance => {
    const html = renderToStaticMarkup(createElement(ServiceReading, { appliance }));
    const linked = blogPosts.filter(post => html.includes(`href="${blogPath(post)}"`));
    expect(linked).toHaveLength(4);
    expect(linked.every(post => post.appliance === appliance)).toBe(true);
    if (appliance === "Paltaryuyan") expect(linked.some(post => post.category === "Qiymət")).toBe(true);
    expect(html).toContain('href="/blog"');
    expect(html).toContain('aria-labelledby="service-reading-title"');
  });
});
