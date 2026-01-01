'use client'

import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [status, setStatus] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('Merci ! Je vous répondrai dans les plus brefs délais.')
    
    // Ici vous pouvez intégrer un service d'envoi d'email comme EmailJS, Formspree, etc.
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setStatus('')
    }, 3000)
  }

  const contactInfo = [
    {
      icon: 'ri-mail-line',
      title: 'Email',
      value: 'andrianiainabichat@gmail.com',
      link: 'mailto:andrianiainabichat@gmail.com'
    },
    {
      icon: 'ri-phone-line',
      title: 'Téléphone',
      value: '034 77 678 52',
      link: 'tel:+261347767852'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Localisation',
      value: 'Toliara, Madagascar',
      link: null
    },
    {
      icon: 'ri-time-line',
      title: 'Disponibilité',
      value: 'Lun - Ven : 8h - 18h',
      link: null
    }
  ]

  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <h2 className="section-title">Contactez-moi</h2>
        
        <p className={styles.subtitle}>
          Un projet en tête ? N'hésitez pas à me contacter pour en discuter !
        </p>

        <div className={styles.contactContent}>
          <div className={styles.contactLeft}>
            <div className={styles.contactInfo}>
              <h3 className={styles.infoTitle}>Informations de Contact</h3>
              <p className={styles.infoDescription}>
                Je suis disponible pour des projets freelance, des stages ou tout simplement 
                pour échanger autour du développement web.
              </p>

              <div className={styles.infoList}>
                {contactInfo.map((info, index) => (
                  <div key={index} className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      <i className={info.icon}></i>
                    </div>
                    <div className={styles.infoContent}>
                      <h4>{info.title}</h4>
                      {info.link ? (
                        <a href={info.link} target={info.link.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                          {info.value}
                        </a>
                      ) : (
                        <p>{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.socialSection}>
                <h4 className={styles.socialTitle}>Suivez-moi sur</h4>
                <div className={styles.socialLinks}>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <i className="ri-github-fill"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <i className="ri-linkedin-box-fill"></i>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <i className="ri-facebook-circle-fill"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                    <i className="ri-instagram-line"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactRight}>
            <div className={styles.formWrapper}>
              <h3 className={styles.formTitle}>Envoyez-moi un message</h3>
              
              <form onSubmit={handleSubmit} className={styles.contactForm}>
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="name">
                      <i className="ri-user-line"></i>
                      Nom complet
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Votre nom"
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="email">
                      <i className="ri-mail-line"></i>
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="subject">
                    <i className="ri-text"></i>
                    Sujet
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Sujet de votre message"
                    required
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">
                    <i className="ri-message-3-line"></i>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Décrivez votre projet..."
                    rows={6}
                    required
                  ></textarea>
                </div>

                {status && (
                  <div className={styles.statusMessage}>
                    <i className="ri-checkbox-circle-line"></i>
                    {status}
                  </div>
                )}

                <button type="submit" className={styles.submitButton}>
                  <span>Envoyer le message</span>
                  <i className="ri-send-plane-fill"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}