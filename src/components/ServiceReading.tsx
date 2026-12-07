import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogPath, blogPosts, type BlogPost } from "@/data/blog";
import { T } from "./LanguageProvider";
import styles from "./DishwasherServicePage.module.css";

export function ServiceReading({ appliance }: { appliance: BlogPost["appliance"] }) {
  const posts = blogPosts.filter(post => post.appliance === appliance);
  const pricing = posts.find(post => post.category === "Qiymət");
  const selected = [...posts.slice(0, 3), ...(pricing ? [pricing] : posts.slice(3, 4))];
  return <section className={`${styles.section} ${styles.white}`} aria-labelledby="service-reading-title">
    <div className="container">
      <div className={styles.sectionHeading}><h2 id="service-reading-title"><T>Faydalı oxu</T></h2></div>
      <ul className={styles.readingLinks}>{selected.map(post => <li key={post.slug}><Link href={blogPath(post)} className={styles.textLink}><T>{post.title}</T><ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul>
      <Link href="/blog" className={styles.textLink}><T>Bütün məqalələr</T><ArrowUpRight size={17} aria-hidden="true" /></Link>
    </div>
  </section>;
}
