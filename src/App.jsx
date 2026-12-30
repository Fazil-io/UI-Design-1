import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { ScrollToTop } from './components/ScrollToTop';
import { Header } from './components/Header';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { StoryPage } from './pages/StoryPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/flora" element={<CategoryPage slug="flora" />} />
            <Route path="/fresh" element={<CategoryPage slug="fresh" />} />
            <Route path="/powders" element={<CategoryPage slug="powders" />} />
            <Route path="/our-story" element={<StoryPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
      </BrowserRouter>
    </CartProvider>
  );
}
