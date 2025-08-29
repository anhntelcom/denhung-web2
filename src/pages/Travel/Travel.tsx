import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Travel.module.css";

export default function Travel() {
  return (
    <>
      <Helmet>
        <title>Du lịch | Đền Hùng</title>
        <meta name="description" content="Hướng dẫn tham quan, giá vé và đường đi tới Đền Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Hướng dẫn du lịch Đền Hùng</h2>
        <div className={styles.content}>
          <p>
            <strong>Vị trí:</strong> Núi Nghĩa Lĩnh, xã Hy Cương, thành phố Việt Trì, tỉnh Phú Thọ.
          </p>
          <p>
            <strong>Giá vé:</strong> Người lớn: 20.000 VNĐ; Trẻ em: 10.000 VNĐ; Miễn phí cho người cao tuổi, người khuyết tật.
          </p>
          <p>
            <strong>Đường đi:</strong> Từ Hà Nội đi theo QL2, cách khoảng 90km, có thể di chuyển bằng xe khách, ô tô hoặc xe máy.
          </p>
          <ul>
            <li>Thời điểm lý tưởng: tháng 3 âm lịch, dịp lễ hội</li>
            <li>Lưu ý: mang theo nước uống, bảo quản tài sản cá nhân</li>
            <li>Có thể kết hợp tham quan các di tích lân cận</li>
          </ul>
        </div>
      </section>
    </>
  );
}