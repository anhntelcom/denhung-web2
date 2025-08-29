import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Gallery.module.css";

// Demo gallery data
const images = [
  { src: "/images/denhung1.jpg", alt: "Cổng Đền Hùng" },
  { src: "/images/denhung2.jpg", alt: "Lễ hội Giỗ tổ Hùng Vương" },
  { src: "/images/denhung3.jpg", alt: "Di tích lăng vua Hùng" },
  { src: "/images/denhung4.jpg", alt: "Khung cảnh Đền Hùng" },
  // ...add more images
];

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Thư viện ảnh | Đền Hùng</title>
        <meta name="description" content="Hình ảnh di tích, lễ hội Đền Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Thư viện ảnh di tích Đền Hùng</h2>
        <div className={styles.grid}>
          {images.map((img) => (
            <div className={styles.card} key={img.src}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <span>{img.alt}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}