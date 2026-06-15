import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Header.css';

function Header() {
  const { t } = useTranslation();

  return (
    <header className="header">
      <div className="container">
        <div className="header-wrapper">
          <Link to="/" className="logo">
            <i className="fas fa-tools"></i>
            <span>Pièces Mécaniques</span>
          </Link>

          <nav className="nav">
            <Link to="/">{t('nav.home')}</Link>
            <Link to="/catalogue">{t('nav.catalogue')}</Link>
            <Link to="/recherche-vehicule">{t('nav.search')}</Link>
            <Link to="/devis">{t('nav.quote')}</Link>
            <Link to="/faq">{t('nav.faq')}</Link>
            <Link to="/contact">{t('nav.contact')}</Link>
          </nav>

          <div className="header-actions">
            <LanguageSwitcher />
            <Link to="/admin" className="btn btn-small">{t('nav.admin')}</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
