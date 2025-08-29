import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Home.module.css";

const news = [
  {
    title: "Lễ hội Giỗ tổ Hùng Vương 2025 thu hút hàng triệu du khách",
    date: "28/08/2025",
    description:
      "Không khí lễ hội rộn ràng với các hoạt động văn hóa đặc sắc, lễ dâng hương trang nghiêm và các chương trình nghệ thuật truyền thống.",
    image: "/images/news1.jpg",
    link: "#",
  },
  {
    title: "Đền Hùng được công nhận là Di tích Quốc gia đặc biệt",
    date: "15/08/2025",
    description:
      "Quần thể Đền Hùng chính thức nhận bằng công nhận, khẳng định vị thế linh thiêng và giá trị lịch sử lâu đời.",
    image: "/images/news2.jpg",
    link: "#",
  },
  {
    title: "Gói tour trải nghiệm Đền Hùng mới cho du khách quốc tế",
    date: "09/08/2025",
    description:
      "Du khách nước ngoài có thể đặt tour tham quan, trải nghiệm lễ hội và khám phá văn hóa Việt Nam ngay tại Đền Hùng.",
    image: "/images/news3.jpg",
    link: "#",
  },
  {
    title: "Học sinh cả nước dâng hương tri ân các Vua Hùng",
    date: "01/08/2025",
    description:
      "Nhiều đoàn học sinh tham gia hoạt động dâng hương, tìm hiểu lịch sử Đền Hùng, giáo dục truyền thống uống nước nhớ nguồn.",
    image: "/images/news4.jpg",
    link: "#",
  },
  {
    title: "Khánh thành tuyến đường kết nối Đền Hùng với trung tâm Việt Trì",
    date: "25/07/2025",
    description:
      "Tuyến đường mới giúp du khách di chuyển thuận tiện, góp phần phát triển du lịch và kinh tế địa phương.",
    image: "/images/news5.jpg",
    link: "#",
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Trang chủ | Đền Hùng - Di tích lịch sử Việt Nam</title>
        <meta
          name="description"
          content="Đền Hùng - Di tích lịch sử quốc gia đặc biệt, nơi tôn vinh các Vua Hùng và truyền thống Việt Nam. Cập nhật tin tức, lịch sử, lễ hội, du lịch, dành cho du khách trong và ngoài nước."
        />
      </Helmet>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Đền Hùng – Cội nguồn dân tộc Việt Nam</h1>
          <h2 className={styles.subtitle}>
            <span role="img" aria-label="Việt Nam">🇻🇳</span> Di tích lịch sử quốc gia đặc biệt
          </h2>
          <p>
            Đền Hùng nằm trên núi Nghĩa Lĩnh, Phú Thọ, là nơi thờ các Vua Hùng – những người đặt nền móng cho đất nước Việt Nam. Mỗi năm, hàng triệu người Việt và du khách về đây dâng hương, tham dự lễ hội truyền thống, khám phá lịch sử và văn hóa dân tộc.
          </p>
          <a href="/lich-su" className={styles.cta}>Khám phá lịch sử Đền Hùng</a>
        </div>
        <div className={styles.heroImage}>
          <img src="/images/hero_denhung.jpg" alt="Đền Hùng" loading="lazy" />
        </div>
      </section>

      {/* Tin tức kiểu báo */}
      <section className={styles.newsLayoutSection}>
        <div className={styles.newsLayoutContainer}>
          {/* Tin nổi bật bên trái */}
          <div className={styles.newsMain}>
            <a href={news[0].link} className={styles.newsMainCard}>
              <div className={styles.newsMainImgWrap}>
                <img src={news[0].image} alt={news[0].title} loading="lazy" />
              </div>
              <div className={styles.newsMainInfo}>
                <span className={styles.newsMainDate}>{news[0].date}</span>
                <h2>{news[0].title}</h2>
                <p>{news[0].description}</p>
                <span className={styles.readMore}>Đọc tiếp &rarr;</span>
              </div>
            </a>
          </div>
          {/* Danh sách tin nhỏ bên phải */}
          <div className={styles.newsSide}>
            {news.slice(1).map((item, idx) => (
              <a href={item.link} className={styles.newsSideCard} key={idx}>
                <div className={styles.newsSideImgWrap}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className={styles.newsSideInfo}>
                  <span className={styles.newsSideDate}>{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        <div className={styles.moreNewsBar}>
          <a href="#" className={styles.moreNewsBtn}>Xem tất cả tin tức</a>
        </div>
      </section>

      {/* Lịch sử Đền Hùng */}
      <section className={styles.historySection}>
        <div className={styles.historyContent}>
          <div>
            <h2 className={styles.sectionTitle}>Lịch sử Đền Hùng</h2>
            <p>
              Đền Hùng là quần thể di tích có lịch sử hàng ngàn năm, gắn liền với truyền thuyết các Vua Hùng dựng nước. Nơi đây lưu giữ nhiều giá trị văn hóa, tâm linh và là địa chỉ đỏ trong hành trình về nguồn của người Việt.
            </p>
            <ul>
              <li><strong>Vị trí:</strong> TP Việt Trì, Phú Thọ</li>
              <li><strong>Giá trị:</strong> Di tích Quốc gia đặc biệt, di sản văn hóa phi vật thể</li>
              <li><strong>Lễ hội lớn:</strong> Giỗ tổ Hùng Vương (10/3 Âm lịch)</li>
            </ul>
            <a href="/lich-su" className={styles.linkMore}>Tìm hiểu chi tiết</a>
          </div>
          <div>
            <img
              src="/images/history_denhung.jpg"
              alt="Lịch sử Đền Hùng"
              className={styles.historyImage}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Liên kết nhanh */}
      <section className={styles.quickLinkSection}>
        <h2 className={styles.sectionTitle}>Khám phá thêm</h2>
        <div className={styles.quickLinks}>
          <a href="/le-hoi" className={styles.quickLink}>
            <span role="img" aria-label="Lễ hội">🎉</span>
            <div>
              <h3>Lễ hội & Văn hóa</h3>
              <p>Trải nghiệm lễ hội Giỗ tổ Hùng Vương và các hoạt động truyền thống đặc sắc.</p>
            </div>
          </a>
          <a href="/du-lich" className={styles.quickLink}>
            <span role="img" aria-label="Du lịch">🗺️</span>
            <div>
              <h3>Hướng dẫn du lịch</h3>
              <p>Thông tin giá vé, đường đi, lưu ý cho du khách trong nước và quốc tế.</p>
            </div>
          </a>
          <a href="/thu-vien-anh" className={styles.quickLink}>
            <span role="img" aria-label="Thư viện ảnh">🖼️</span>
            <div>
              <h3>Thư viện ảnh</h3>
              <p>Hình ảnh đẹp về quần thể di tích và lễ hội Đền Hùng.</p>
            </div>
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.ctaSection}>
        <div>
          <h2>Hành trình về cội nguồn dân tộc Việt Nam</h2>
          <p>
            Dù bạn là người Việt hay du khách quốc tế, Đền Hùng luôn chào đón bạn khám phá lịch sử, văn hóa, tâm linh và truyền thống đoàn kết của dân tộc Việt Nam.
          </p>
          <a href="/lien-he" className={styles.ctaLarge}>
            Liên hệ & Xem bản đồ
          </a>
        </div>
      </section>
    </>
  );
}