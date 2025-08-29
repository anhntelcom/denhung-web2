import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Kings.module.css";

const kings = [
  { name: "Hùng Vương thứ nhất", years: "2879–2794 TCN", desc: "Người sáng lập nhà nước Văn Lang, đặt nền móng văn hóa Việt cổ." },
  { name: "Hùng Vương thứ hai", years: "2793–2525 TCN", desc: "Tiếp tục củng cố nhà nước Văn Lang." },
  { name: "Hùng Vương thứ ba", years: "2524–2257 TCN", desc: "Phát triển nông nghiệp, xây dựng lũy tre làng." },
  // ...và các đời tiếp theo
  { name: "Hùng Vương thứ mười tám", years: "853–258 TCN", desc: "Đời vua cuối cùng, kết thúc thời kỳ Hùng Vương, mở đầu thời Âu Lạc." },
];

export default function Kings() {
  return (
    <>
      <Helmet>
        <title>Các vua Hùng | Đền Hùng</title>
        <meta name="description" content="Thông tin về 18 đời vua Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Thông tin 18 đời vua Hùng</h2>
        <div className={styles.grid}>
          {kings.map((king, idx) => (
            <div key={king.name} className={styles.card}>
              <h3>{king.name}</h3>
              <span>{king.years}</span>
              <p>{king.desc}</p>
            </div>
          ))}
        </div>
        <small className={styles.note}>* Thông tin các đời vua dựa theo truyền thuyết và sử liệu dân gian.</small>
      </section>
    </>
  );
}