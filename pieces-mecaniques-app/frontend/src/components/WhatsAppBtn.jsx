import { useTranslation } from 'react-i18next';
import './WhatsAppBtn.css';

function WhatsAppBtn() {
  const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '+237123456789';
  const { t } = useTranslation();

  const handleWhatsAppClick = (message = 'Bonjour, je vous contacte depuis votre site.') => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodedMessage}`;
    window.open(url, '_blank');
  };

  return (
    <button
      className="whatsapp-btn"
      onClick={() => handleWhatsAppClick()}
      title="Contacter via WhatsApp"
      aria-label="WhatsApp button"
    >
      <i className="fab fa-whatsapp"></i>
    </button>
  );
}

export default WhatsAppBtn;
