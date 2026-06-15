import { useState, useEffect } from 'react';
import { login, getProducts, getQuotes, getFAQ, getQuoteStats, createProduct } from '../api/api';
import './AdminPanel.css';

function AdminPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [faqItems, setFaqItems] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
      loadData();
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    try {
      const { data } = await login(email, password);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setIsLoggedIn(true);
      setEmail('');
      setPassword('');
      loadData();
    } catch (error) {
      setLoginError('Identifiants invalides');
    }
  };

  const loadData = async () => {
    try {
      const [prodRes, quoteRes, faqRes, statsRes] = await Promise.all([
        getProducts(),
        getQuotes(),
        getFAQ(),
        getQuoteStats()
      ]);
      setProducts(prodRes.data);
      setQuotes(quoteRes.data);
      setFaqItems(faqRes.data);
      setStats(statsRes.data);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="admin-login">
        <div className="login-card">
          <h1>Administration</h1>
          <p>Connectez-vous pour accéder au tableau de bord</p>

          <form onSubmit={handleLogin}>
            {loginError && <div className="error-message">{loginError}</div>}

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn">Se connecter</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <nav className="admin-nav">
        <h2>Tableau de Bord</h2>
        <button onClick={handleLogout} className="logout-btn">
          <i className="fas fa-sign-out-alt"></i> Déconnexion
        </button>
      </nav>

      <div className="admin-container">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <i className="fas fa-chart-bar"></i> Tableau de Bord
          </button>
          <button
            className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            <i className="fas fa-boxes"></i> Produits
          </button>
          <button
            className={`tab-btn ${activeTab === 'quotes' ? 'active' : ''}`}
            onClick={() => setActiveTab('quotes')}
          >
            <i className="fas fa-envelope"></i> Devis
          </button>
          <button
            className={`tab-btn ${activeTab === 'faq' ? 'active' : ''}`}
            onClick={() => setActiveTab('faq')}
          >
            <i className="fas fa-question-circle"></i> FAQ
          </button>
        </div>

        <div className="tab-content">
          {/* Dashboard */}
          {activeTab === 'dashboard' && (
            <div className="dashboard">
              <h2>Bienvenue!</h2>
              {stats && (
                <div className="stats-grid">
                  <div className="stat-box">
                    <i className="fas fa-boxes"></i>
                    <div>
                      <h3>{products.length}</h3>
                      <p>Produits</p>
                    </div>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-envelope"></i>
                    <div>
                      <h3>{stats.total}</h3>
                      <p>Devis total</p>
                    </div>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-clock"></i>
                    <div>
                      <h3>{stats.new}</h3>
                      <p>Nouveaux devis</p>
                    </div>
                  </div>
                  <div className="stat-box">
                    <i className="fas fa-check"></i>
                    <div>
                      <h3>{stats.processed}</h3>
                      <p>Devis traités</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Products */}
          {activeTab === 'products' && (
            <div className="products-tab">
              <h2>Gestion des Produits</h2>
              <div className="products-table">
                <table>
                  <thead>
                    <tr>
                      <th>Référence</th>
                      <th>Nom</th>
                      <th>Catégorie</th>
                      <th>Disponibilité</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 10).map(product => (
                      <tr key={product.id}>
                        <td>{product.reference}</td>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>
                          <span className={`badge badge-${product.availability === 'in_stock' ? 'success' : 'warning'}`}>
                            {product.availability}
                          </span>
                        </td>
                        <td>
                          <button className="btn-small">Éditer</button>
                          <button className="btn-small btn-danger">Supprimer</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Quotes */}
          {activeTab === 'quotes' && (
            <div className="quotes-tab">
              <h2>Demandes de Devis</h2>
              <div className="quotes-table">
                <table>
                  <thead>
                    <tr>
                      <th>Nom</th>
                      <th>Téléphone</th>
                      <th>Ville</th>
                      <th>Date</th>
                      <th>Statut</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {quotes.slice(0, 10).map(quote => (
                      <tr key={quote.id}>
                        <td>{quote.first_name} {quote.last_name}</td>
                        <td>{quote.phone}</td>
                        <td>{quote.city}</td>
                        <td>{new Date(quote.created_at).toLocaleDateString('fr-FR')}</td>
                        <td>
                          <span className={`badge badge-${quote.status === 'new' ? 'danger' : quote.status === 'in_progress' ? 'warning' : 'success'}`}>
                            {quote.status}
                          </span>
                        </td>
                        <td>
                          <button className="btn-small">Détails</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* FAQ */}
          {activeTab === 'faq' && (
            <div className="faq-tab">
              <h2>Gestion des FAQ</h2>
              <div className="faq-list-admin">
                {faqItems.map(item => (
                  <div key={item.id} className="faq-item-admin">
                    <h3>{item.question_fr}</h3>
                    <p>{item.answer_fr}</p>
                    <div className="actions">
                      <button className="btn-small">Éditer</button>
                      <button className="btn-small btn-danger">Supprimer</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
