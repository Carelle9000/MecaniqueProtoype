import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { createQuote } from '../api/api';
import './QuoteForm.css';

function QuoteForm() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone: '',
    email: '',
    city: '',
    client_type: '',
    product_references: '',
    description: '',
    quantity: 1
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const selectedProduct = sessionStorage.getItem('selectedProduct');
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        product_references: selectedProduct
      }));
      sessionStorage.removeItem('selectedProduct');
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await createQuote(formData);
      setMessage({
        type: 'success',
        text: t('quote.success')
      });
      setFormData({
        first_name: '',
        last_name: '',
        phone: '',
        email: '',
        city: '',
        client_type: '',
        product_references: '',
        description: '',
        quantity: 1
      });
    } catch (error) {
      setMessage({
        type: 'error',
        text: t('quote.error')
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="quote-form">
      <div className="container">
        <h1>{t('quote.title') || 'Demander un Devis'}</h1>
        <p className="subtitle">
          <i className="fas fa-file-invoice-dollar"></i>
          {' '}Remplissez ce formulaire pour recevoir votre devis
        </p>

        <div className="form-wrapper">
          {message && (
            <div className={`message message-${message.type}`}>
              <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>
                  <i className="fas fa-user"></i> {t('quote.firstName')} *
                </label>
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  placeholder="Votre prénom"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-user"></i> {t('quote.lastName')} *
                </label>
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <i className="fas fa-phone"></i> {t('quote.phone')} *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+237 6XX XXX XXX"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-envelope"></i> {t('quote.email')}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <i className="fas fa-map-marker-alt"></i> {t('quote.city')} *
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Ex: Yaoundé, Douala..."
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-briefcase"></i> {t('quote.clientType')}
                </label>
                <select name="client_type" value={formData.client_type} onChange={handleChange}>
                  <option value="">Sélectionner un type</option>
                  <option value="particular">Particulier</option>
                  <option value="garage">Garagiste</option>
                  <option value="company">Entreprise</option>
                  <option value="reseller">Revendeur</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>
                <i className="fas fa-barcode"></i> {t('quote.reference')} *
              </label>
              <input
                type="text"
                name="product_references"
                value={formData.product_references}
                onChange={handleChange}
                placeholder="Ex: ALT-120-001, FIL-AIR-001..."
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>
                  <i className="fas fa-boxes"></i> {t('quote.quantity')}
                </label>
                <input
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleChange}
                  min="1"
                  placeholder="Quantité"
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                <i className="fas fa-pen-fancy"></i> {t('quote.description')}
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                placeholder="Décrivez votre besoin, votre application, les contraintes spéciales..."
              ></textarea>
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? <span className="loading-small"></span> : <i className="fas fa-paper-plane"></i>}
              {loading ? ' Envoi...' : ' ' + t('quote.submit')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default QuoteForm;
