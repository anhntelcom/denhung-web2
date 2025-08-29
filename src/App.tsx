import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import styles from "./App.module.css";

const Home = lazy(() => import("./pages/Home/Home"));
const History = lazy(() => import("./pages/History/History"));
const Kings = lazy(() => import("./pages/Kings/Kings"));
const Festival = lazy(() => import("./pages/Festival/Festival"));
const Travel = lazy(() => import("./pages/Travel/Travel"));
const Gallery = lazy(() => import("./pages/Gallery/Gallery"));
const Contact = lazy(() => import("./pages/Contact/Contact"));

function App() {
  return (
    <Router>
      <Helmet>
        <title>Đền Hùng - Di tích lịch sử Việt Nam</title>
        <meta name="description" content="Thông tin về Đền Hùng, các vua Hùng, lễ hội và hướng dẫn tham quan di tích." />
        <html lang="vi" />
      </Helmet>
      <div className={styles.wrapper}>
        <Navbar />
        <main className={styles.main}>
          <Suspense fallback={<div className={styles.loading}>Đang tải...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/lich-su" element={<History />} />
              <Route path="/cac-vua-hung" element={<Kings />} />
              <Route path="/le-hoi" element={<Festival />} />
              <Route path="/du-lich" element={<Travel />} />
              <Route path="/thu-vien-anh" element={<Gallery />} />
              <Route path="/lien-he" element={<Contact />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;