import { blogCategories, blogPosts } from "@/data/blog";
import { BlogLibrary } from "./BlogLibrary";

// Keep full article bodies and references on the server, not in the listing bundle.
export function BlogIndex() {
  const posts = blogPosts.map(({ slug, category, title, excerpt, appliance, image, alt, imageKind }) => ({ slug, category, title, excerpt, appliance, image, alt, imageKind }));
  return <BlogLibrary posts={posts} categories={blogCategories} />;
}
