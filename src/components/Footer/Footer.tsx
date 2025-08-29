import React from "react";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} Đền Hùng | Thiết kế với React & Typescript</span>
    </footer>
  );
}