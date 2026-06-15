import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation d'envoi
    setMessage({
      type: 'success',
      text: 'Message envoyé avec succès!'
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <div className="container">
        <h1>
          <i className="fas fa-envelope"></i> Nous Contacter
        </h1>
        <p className="subtitle">
          Nous sommes ici pour répondre à vos questions et vous aider au mieux
        </p>

        <div className="contact-wrapper">
          <div className="contact-form">
            {message && (
              <div className={`message message-${message.type}`}>
                <i className={`fas fa-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'}`}></i>
                {message.text}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>
                  <i className="fas fa-user"></i> Nom Complet *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-envelope"></i> Adresse Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-heading"></i> Sujet *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Objet de votre message"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <i className="fas fa-pen"></i> Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Décrivez votre demande en détail..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn">
                <i className="fas fa-paper-plane"></i> Envoyer le Message
              </button>
            </form>
          </div>

          <div className="contact-info">
            <h2>
              <i className="fas fa-info-circle"></i> Nos Coordonnées
            </h2>

            <div className="info-item">
              <i className="fas fa-map-marker-alt"></i>
              <div>
                <h3>📍 Adresse</h3>
                <p>Douala, Cameroun</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-phone"></i>
              <div>
                <h3>📞 Téléphone</h3>
                <p>+237 6XX XXX XXX</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fas fa-envelope"></i>
              <div>
                <h3>📧 Email</h3>
                <p>contact@pieces-mecaniques.cm</p>
              </div>
            </div>

            <div className="info-item">
              <i className="fab fa-whatsapp"></i>
              <div>
                <h3>💬 WhatsApp</h3>
                <p>+237 6XX XXX XXX</p>
              </div>
            </div>

            <h2>🕒 Horaires d'Ouverture</h2>
            <p>📅 Lundi - Vendredi</p>
            <p style={{ marginBottom: '0.8rem' }}>8h00 - 17h00</p>

            <p>📅 Samedi</p>
            <p style={{ marginBottom: '0.8rem' }}>9h00 - 13h00</p>

            <p>📅 Dimanche</p>
            <p>Fermé</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
