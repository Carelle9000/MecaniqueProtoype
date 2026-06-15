import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProducts, getCategories } from '../api/api';
import './Catalogue.css';

function Catalogue() {
  const { t } = useTranslation();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' ou 'list'

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [search, selectedCategory]);

  const fetchCategories = async () => {
    try {
      const { data } = await getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await getProducts({
        category: selectedCategory,
        search: search
      });
      setProducts(data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="catalogue">
      <div className="container">
        <h1>{t('catalogue.title')}</h1>

        <div className="catalogue-wrapper">
          {/* Sidebar */}
          <aside className="sidebar">
            <div className="filter-group">
              <h3>{t('catalogue.categories')}</h3>
              <button
                className={`filter-btn ${selectedCategory === '' ? 'active' : ''}`}
                onClick={() => setSelectedCategory('')}
              >
                Tous
              </button>
              {categories.map(cat => (
                <button
                  key={cat.category}
                  className={`filter-btn ${selectedCategory === cat.category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.category)}
                >
                  {cat.category}
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <section className="catalogue-content">
            <div className="search-and-view">
              <div className="search-bar">
                <input
                  type="text"
                  placeholder={t('catalogue.searchPlaceholder')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn"><i className="fas fa-search"></i></button>
              </div>

              <div className="view-toggle">
                <button
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                  title="Vue grille"
                >
                  <i className="fas fa-th"></i>
                </button>
                <button
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                  title="Vue liste"
                >
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>

            {loading ? (
              <div className="loading-container">
                <div className="loading"></div>
                <p>Chargement des produits...</p>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="product-count">
                  <p>{products.length} produit(s) trouvé(s)</p>
                </div>
                <div className={`products-${viewMode}`}>
                  {products.map(product => (
                    <Link key={product.id} to={`/produit/${product.id}`} className="product-card">
                      <div className="product-image">
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} loading="lazy" />
                        ) : (
                          <div className="placeholder"><i className="fas fa-image"></i></div>
                        )}
                      </div>
                      <div className="product-info">
                        <h3>{product.name}</h3>
                        <p className="reference">Ref: {product.reference}</p>
                        {viewMode === 'list' && product.description && (
                          <p className="description">{product.description}</p>
                        )}
                        <div className="product-footer-catalog">
                          <span className={`badge badge-${product.availability === 'in_stock' ? 'success' : 'warning'}`}>
                            {product.availability === 'in_stock' ? 'En stock' : 'Sur commande'}
                          </span>
                          <span className="view-link">Voir détails →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            ) : (
              <div className="no-products">
                <i className="fas fa-inbox"></i>
                <p>Aucun produit trouvé</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default Catalogue;
