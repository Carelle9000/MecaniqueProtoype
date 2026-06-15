import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getFAQ } from '../api/api';
import './FAQ.css';

function FAQ() {
  const { t, i18n } = useTranslation();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const fetchFAQ = async () => {
      try {
        const { data } = await getFAQ();
        setFaqs(data);
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQ();
  }, []);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const getContent = (item) => {
    if (i18n.language === 'en') {
      return { question: item.question_en, answer: item.answer_en };
    }
    return { question: item.question_fr, answer: item.answer_fr };
  };

  return (
    <div className="faq-page">
      <div className="container">
        <h1>
          <i className="fas fa-question-circle"></i> {t('faq.title') || 'Questions Fréquentes'}
        </h1>
        <p>Trouvez les réponses aux questions courantes sur nos produits et services</p>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
            <div className="loading"></div>
          </div>
        ) : faqs.length > 0 ? (
          <div className="faq-list">
            {faqs.map((item, index) => {
              const { question, answer } = getContent(item);
              return (
                <div
                  key={item.id}
                  className={`faq-item ${openId === item.id ? 'open' : ''}`}
                  onClick={() => toggleFAQ(item.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="faq-question">
                    <h3>
                      <i className="fas fa-check-circle" style={{ marginRight: '0.8rem', opacity: 0.6 }}></i>
                      {question}
                    </h3>
                    <i className="fas fa-chevron-down"></i>
                  </div>
                  {openId === item.id && (
                    <div className="faq-answer">
                      <p>{answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#b0b0c0' }}>
            <i className="fas fa-inbox" style={{ fontSize: '2.5rem', marginBottom: '1rem', opacity: 0.5 }}></i>
            <p>Aucune FAQ disponible pour le moment</p>
          </div>
        )}

        <div className="faq-contact">
          <h2>
            <i className="fas fa-headset" style={{ marginRight: '0.8rem' }}></i>
            Vous n'avez pas trouvé votre réponse?
          </h2>
          <p>Nous sommes ici pour vous aider. Contactez notre équipe support dès maintenant!</p>
          <a href="https://wa.me/237123456789" target="_blank" rel="noopener noreferrer" className="btn">
            <i className="fab fa-whatsapp"></i> Chat WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
