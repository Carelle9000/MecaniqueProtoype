import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getProductById } from '../api/api';
import './ProductDetail.css';

function ProductDetail() {
  const { t } = useTranslation();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="container loading"></div>;
  }

  if (!product) {
    return <div className="container"><p>Produit non trouvé</p></div>;
  }

  const handleQuoteClick = () => {
    // Stocker la référence et rediriger vers le formulaire de devis
    sessionStorage.setItem('selectedProduct', product.reference);
    window.location.href = '/devis';
  };

  return (
    <div className="product-detail">
      <div className="container">
        <Link to="/catalogue" className="back-link">← Retour au catalogue</Link>

        <div className="detail-wrapper">
          <div className="product-images">
            {product.image_url ? (
              <img src={product.image_url} alt={product.name} />
            ) : (
              <div className="placeholder"><i className="fas fa-image"></i></div>
            )}
          </div>

          <div className="product-details">
            <h1>{product.name}</h1>

            <div className="meta-info">
              <p><strong>Référence:</strong> {product.reference}</p>
              {product.oem_reference && (
                <p><strong>Référence OEM:</strong> {product.oem_reference}</p>
              )}
              <p><strong>Catégorie:</strong> {product.category}</p>
              {product.subcategory && (
                <p><strong>Sous-catégorie:</strong> {product.subcategory}</p>
              )}
            </div>

            <div className="availability">
              <span className={`badge badge-${product.availability === 'in_stock' ? 'success' : product.availability === 'on_order' ? 'warning' : 'danger'}`}>
                {product.availability === 'in_stock' ? t('catalogue.inStock') :
                 product.availability === 'on_order' ? t('catalogue.onOrder') :
                 t('catalogue.unavailable')}
              </span>
            </div>

            {product.description && (
              <div className="description">
                <h3>Description</h3>
                <p>{product.description}</p>
              </div>
            )}

            {product.compatible_vehicles && (
              <div className="compatible-vehicles">
                <h3>Véhicules compatibles</h3>
                <p>{product.compatible_vehicles}</p>
              </div>
            )}

            <div className="actions">
              <button className="btn" onClick={handleQuoteClick}>
                <i className="fas fa-envelope"></i> {t('quote.title')}
              </button>
              <button className="btn btn-outline">
                <i className="fas fa-heart"></i> Ajouter aux favoris
              </button>
            </div>

            <div className="contact-cta">
              <p>Des questions sur ce produit?</p>
              <a href="https://wa.me/237123456789" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                <i className="fab fa-whatsapp"></i> Contacter sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
