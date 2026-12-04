import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { T } from "@/components/LanguageProvider";
import { LocalizedImage } from "@/components/LocalizedElements";
import type { BlogPost } from "@/data/blog";
import styles from "./Blog.module.css";

export type BlogSummary = Pick<BlogPost, "slug" | "category" | "title" | "excerpt" | "appliance" | "image" | "alt" | "imageKind">;

export function BlogCard({ post, featured = false }: { post: BlogSummary; featured?: boolean }) {
  return <Link href={`/blog/${post.slug}`} className={`${styles.card} ${featured ? styles.featured : ""}`}>
    <div className={`${styles.cardVisual} ${post.imageKind === "editorial" ? styles.editorialVisual : ""}`}>
      <LocalizedImage src={post.image} alt={post.alt} fill sizes={featured ? "(min-width: 900px) 700px, 92vw" : "(min-width: 900px) 160px, (min-width: 600px) 30vw, 92vw"} className={styles.cardImage} priority={featured} />
    </div>
    <div className={styles.cardCopy}>
      <div className={styles.cardMeta}><span className={styles.tag}><T>{post.category}</T></span><span><T>{post.appliance}</T></span></div>
      <h2><T>{post.title}</T></h2>
      <p><T>{post.excerpt}</T></p>
      <div className={styles.cardBottom}><span><T>Məqaləni oxu</T></span><ArrowUpRight aria-hidden="true" size={21} /></div>
    </div>
  </Link>;
}
