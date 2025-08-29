import React from "react";
import { Helmet } from "react-helmet";
import styles from "./History.module.css";

export default function History() {
  return (
    <>
      <Helmet>
        <title>Lịch sử | Đền Hùng</title>
        <meta name="description" content="Nguồn gốc và quá trình phát triển Đền Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Nguồn gốc và phát triển Đền Hùng</h2>
        <div className={styles.content}>
          <p>
            Đền Hùng là khu di tích lịch sử quốc gia đặc biệt, nằm trên núi Nghĩa Lĩnh, Phú Thọ. Theo truyền thuyết, nơi đây là nơi các vua Hùng lập quốc, đặt nền móng cho văn hóa Việt Nam.
          </p>
          <p>
            Qua hàng ngàn năm, Đền Hùng đã trở thành biểu tượng tâm linh, nơi tưởng nhớ các vị vua Hùng và truyền thống “Uống nước nhớ nguồn” của dân tộc. Khu di tích gồm nhiều đền, lăng, và di vật lịch sử, thu hút hàng triệu lượt khách mỗi năm.
          </p>
        </div>
      </section>
    </>
  );
}