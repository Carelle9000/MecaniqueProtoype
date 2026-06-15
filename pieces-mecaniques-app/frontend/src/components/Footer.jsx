import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Footer.css';

function Footer() {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Pièces Mécaniques</h4>
            <p>Votre partenaire de confiance pour toutes vos pièces automobiles au Cameroun.</p>
            <div className="social-links">
              <a href="#" title="Facebook"><i className="fab fa-facebook"></i></a>
              <a href="#" title="WhatsApp"><i className="fab fa-whatsapp"></i></a>
              <a href="#" title="Phone"><i className="fas fa-phone"></i></a>
            </div>
          </div>

          <div className="footer-section">
            <h4>{t('footer.about')}</h4>
            <ul>
              <li><Link to="/catalogue">{t('nav.catalogue')}</Link></li>
              <li><Link to="/faq">{t('nav.faq')}</Link></li>
              <li><Link to="/contact">{t('nav.contact')}</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>{t('footer.contact')}</h4>
            <p>Email: contact@pieces-mecaniques.cm</p>
            <p>Tél: +237 6XX XXX XXX</p>
            <p>Adresse: Douala, Cameroun</p>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Recevez les dernières offres</p>
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Votre email"
                required
              />
              <button type="submit" className="btn btn-small">S'abonner</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Pièces Mécaniques. {t('footer.rights')}.</p>
          <p>Créé avec <span style={{color: 'red'}}>♥</span> pour le Cameroun</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
