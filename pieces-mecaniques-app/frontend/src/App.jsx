import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './i18n';

import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppBtn from './components/WhatsAppBtn';

import Home from './pages/Home';
import Catalogue from './pages/Catalogue';
import ProductDetail from './pages/ProductDetail';
import VehicleSearch from './pages/VehicleSearch';
import QuoteForm from './pages/QuoteForm';
import FAQ from './pages/FAQ';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';

function App() {
  const { i18n } = useTranslation();

  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/produit/:id" element={<ProductDetail />} />
            <Route path="/recherche-vehicule" element={<VehicleSearch />} />
            <Route path="/devis" element={<QuoteForm />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
        <WhatsAppBtn />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
