import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProducts } from '../api/api';
import './Home.css';

function Home() {
  const { t } = useTranslation();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const { data } = await getProducts({ featured: true, limit: 12 });
        setFeatured(data);
      } catch (error) {
        console.error('Erreur lors de la récupération des produits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>{t('home.title')}</h1>
          <p>{t('home.subtitle')}</p>
          <Link to="/catalogue" className="btn btn-lg">
            {t('home.cta')}
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <i className="fas fa-boxes"></i>
              <h3>500+</h3>
              <p>Produits en stock</p>
            </div>
            <div className="stat-card">
              <i className="fas fa-truck"></i>
              <h3>Livraison</h3>
              <p>Partout au Cameroun</p>
            </div>
            <div className="stat-card">
              <i className="fas fa-headset"></i>
              <h3>Support</h3>
              <p>Disponible 24/7</p>
            </div>
            <div className="stat-card">
              <i className="fas fa-check-circle"></i>
              <h3>Garantie</h3>
              <p>100% Original</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <h2>{t('home.featured')}</h2>
          {loading ? (
            <div className="loading"></div>
          ) : featured.length > 0 ? (
            <div className="products-grid">
              {featured.map(product => (
                <Link key={product.id} to={`/produit/${product.id}`} className="product-card">
                  <div className="product-image">
                    {product.image_url ? (
                      <img src={product.image_url} alt={product.name} />
                    ) : (
                      <i className="fas fa-image"></i>
                    )}
                  </div>
                  <h3>{product.name}</h3>
                  <p className="reference">Ref: {product.reference}</p>
                  <div className="product-footer">
                    <span className={`badge badge-${product.availability === 'in_stock' ? 'success' : 'warning'}`}>
                      {product.availability === 'in_stock' ? 'En stock' : 'Sur commande'}
                    </span>
                    <span className="cta">En savoir plus →</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center">Aucun produit en vedette pour le moment</p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Besoin d'aide ?</h2>
          <p>Trouvez la pièce exacte que vous cherchez</p>
          <div className="cta-buttons">
            <Link to="/recherche-vehicule" className="btn">
              Rechercher par véhicule
            </Link>
            <Link to="/devis" className="btn btn-secondary">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
