import { Quote } from "lucide-react";
import { T } from "./LanguageProvider";
import { CustomerReviewCarousel } from "./CustomerReviewCarousel";
import { customerReviews } from "@/data/customer-reviews";
import styles from "./CustomerReviews.module.css";

export function CustomerReviews() {
  if (!customerReviews.length) return null;

  return <section className={styles.section} id="musteri-reyleri" aria-labelledby="customer-reviews-title">
    <div className="container">
      <div className={styles.heading}>
        <span className={styles.eyebrow}><T>Rəylər</T></span>
        <h2 id="customer-reviews-title"><T>Müştəri rəyləri</T></h2>
        <p><T>Müştərilərimiz nə deyir?</T></p>
      </div>
      <CustomerReviewCarousel total={customerReviews.length}>
        {customerReviews.map(review => <li className={styles.card} key={review.id} data-review-id={review.id}>
          <figure>
            <Quote className={styles.quote} size={32} aria-hidden="true" />
            <blockquote><p><T>{review.text}</T></p></blockquote>
            <figcaption>
              <span className={styles.avatar} aria-hidden="true">{review.initials}</span>
              <cite className={styles.author}>{review.name}</cite>
            </figcaption>
          </figure>
        </li>)}
      </CustomerReviewCarousel>
    </div>
  </section>;
}
