import { ArrowUpRight, MessageSquareQuote, Quote } from "lucide-react";
import { T } from "./LanguageProvider";
import { CustomerReviewCarousel } from "./CustomerReviewCarousel";
import { customerReviews } from "@/data/customer-reviews";
import { siteConfig, whatsappHref } from "@/config/site";
import styles from "./CustomerReviews.module.css";

export function CustomerReviews() {
  if (!customerReviews.length) return null;

  return <section className={styles.section} id="musteri-reyleri" aria-labelledby="customer-reviews-title">
    <div className="container">
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}><MessageSquareQuote size={18} aria-hidden="true" /><T>Sizin təcrübəniz</T></span>
          <h2 id="customer-reviews-title"><T>Müştəri rəyləri</T></h2>
          <p><T>Bizimlə paylaşılan xidmət təəssüratları.</T></p>
        </div>
        <a className={styles.share} href={whatsappHref(siteConfig.whatsapp) ?? "/elaqe"} target="_blank" rel="noopener noreferrer"><T>Rəyinizi paylaşın</T><ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
      <CustomerReviewCarousel total={customerReviews.length}>
        {customerReviews.map(review => <li className={styles.card} key={review.id} data-review-id={review.id}>
          <figure>
            <Quote className={styles.quote} size={34} aria-hidden="true" />
            <blockquote><p><T>{review.text}</T></p></blockquote>
            <figcaption>
              <span className={styles.avatar} aria-hidden="true">{review.initials}</span>
              <span className={styles.author}><cite>{review.name}</cite><span><T>Müştəri rəyi</T></span></span>
            </figcaption>
          </figure>
        </li>)}
      </CustomerReviewCarousel>
    </div>
  </section>;
}
