import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Festival.module.css";

export default function Festival() {
  return (
    <>
      <Helmet>
        <title>Lễ hội | Đền Hùng</title>
        <meta name="description" content="Giỗ tổ Hùng Vương và hoạt động văn hóa tại Đền Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Lễ hội Đền Hùng & Giỗ tổ Hùng Vương</h2>
        <div className={styles.content}>
          <p>
            Lễ hội Đền Hùng diễn ra vào ngày 10/3 Âm lịch hàng năm, thu hút hàng triệu người dân Việt về dâng hương tưởng nhớ các vua Hùng, thể hiện tinh thần đoàn kết dân tộc.
          </p>
          <ul>
            <li>Rước kiệu, dâng lễ vật</li>
            <li>Thi đấu vật, hát xoan, hát chèo</li>
            <li>Trưng bày hiện vật, triển lãm văn hóa</li>
            <li>Hoạt động tín ngưỡng và giáo dục truyền thống</li>
          </ul>
        </div>
      </section>
    </>
  );
}