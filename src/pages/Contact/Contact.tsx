import React from "react";
import { Helmet } from "react-helmet";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Liên hệ | Đền Hùng</title>
        <meta name="description" content="Thông tin liên hệ và bản đồ Đền Hùng." />
      </Helmet>
      <section className={styles.section}>
        <h2>Thông tin liên hệ</h2>
        <div className={styles.content}>
          <p><strong>Địa chỉ:</strong> Khu di tích Đền Hùng, xã Hy Cương, TP. Việt Trì, Phú Thọ</p>
          <p><strong>Điện thoại:</strong> 0210 3868 168</p>
          <p><strong>Email:</strong> info@denhung.vn</p>
          <div className={styles.map}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.035340066171!2d105.31812417407469!3d21.342308079255106!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134f9e7e7e4be43%3A0x7e1a1b6b1b0e8cdb!2zS2h1IGRpIHRpY2ggxJDDtG4gSMawbmcsIEh5IEPhuqNuZywgVMOibiBQaOG7pywgUXXhuqNuZyBQaOG7pywgUXXhuqNuZyBQaOG7pywgVmlldCBUcsOjaSwgUGjDumEgVGjhuqNv!5e0!3m2!1svi!2s!4v1693449017196!5m2!1svi!2s"
              width="100%"
              height="230"
              style={{ border: 0, borderRadius: "8px" }}
              allowFullScreen
              loading="lazy"
              title="Bản đồ Đền Hùng"
            />
          </div>
        </div>
      </section>
    </>
  );
}