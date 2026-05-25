import { HashRouter, Routes, Route } from 'react-router-dom';
import SvgSprite from './components/SvgSprite';
import TopBar from './components/TopBar';
import DesktopNav from './components/DesktopNav';
import MobileNav from './components/MobileNav';
import Footer from './components/Footer';
import StickyElements from './components/StickyElements';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PlacementsPage from './pages/PlacementsPage';
import ReviewsPage from './pages/ReviewsPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import './App.css';

export default function App() {
  return (
    <HashRouter>
      <SvgSprite />
      <TopBar />
      <DesktopNav />
      <MobileNav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/placements" element={<PlacementsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <StickyElements />
    </HashRouter>
  );
}
