'use client'

import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projets', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ]

  const socialLinks = [
    { icon: 'ri-github-fill', href: 'https://github.com', name: 'GitHub' },
    { icon: 'ri-linkedin-box-fill', href: 'https://linkedin.com', name: 'LinkedIn' },
    { icon: 'ri-facebook-circle-fill', href: 'https://facebook.com', name: 'Facebook' },
    { icon: 'ri-instagram-line', href: 'https://instagram.com', name: 'Instagram' }
  ]

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerLeft}>
            <div className={styles.logo}>
              <span className={styles.logoText}>AFB</span>
              <span className={styles.logoDot}>.</span>
            </div>
            <p className={styles.tagline}>
              Développeur Frontend passionné par la création d'expériences web modernes et performantes
            </p>
            
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <i className="ri-mail-line"></i>
                <a href="mailto:andrianiainabichat@gmail.com">andrianiainabichat@gmail.com</a>
              </div>
              <div className={styles.contactItem}>
                <i className="ri-phone-line"></i>
                <a href="tel:+261347767852">034 77 678 52</a>
              </div>
              <div className={styles.contactItem}>
                <i className="ri-map-pin-line"></i>
                <span>Toliara, Madagascar</span>
              </div>
            </div>
          </div>

          <div className={styles.footerCenter}>
            <h4 className={styles.footerTitle}>Liens Rapides</h4>
            <ul className={styles.quickLinks}>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href}>
                    <i className="ri-arrow-right-s-line"></i>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerRight}>
            <h4 className={styles.footerTitle}>Restons Connectés</h4>
            <p className={styles.socialText}>
              Suivez-moi sur les réseaux sociaux pour voir mes derniers projets et actualités
            </p>
            
            <div className={styles.socialLinks}>
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={social.name}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.divider}></div>
          <div className={styles.copyright}>
            <p>
              © {currentYear} <span className={styles.highlight}>Andrianiaina Florin Bichat</span>. 
              Tous droits réservés.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}