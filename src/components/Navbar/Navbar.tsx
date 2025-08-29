import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const navItems = [
  { to: "/", label: "Trang chủ" },
  { to: "/lich-su", label: "Lịch sử" },
  { to: "/cac-vua-hung", label: "Các vua Hùng" },
  { to: "/le-hoi", label: "Lễ hội" },
  { to: "/du-lich", label: "Du lịch" },
  { to: "/thu-vien-anh", label: "Thư viện ảnh" },
  { to: "/lien-he", label: "Liên hệ" },
];

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Đền Hùng</div>
      <ul className={styles.navList}>
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                isActive ? styles.active : undefined
              }
              end={item.to === "/"}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}