'use client'

import styles from './Services.module.css'

export default function Services() {
  const services = [
    {
      icon: 'ri-code-s-slash-line',
      title: 'Développement Web',
      description: 'Création de sites web modernes, performants et responsive avec les dernières technologies (React, Next.js)',
      features: ['Sites vitrine', 'Applications web', 'SPA/PWA']
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Design UI/UX',
      description: 'Conception d\'interfaces utilisateur intuitives et esthétiques pour une expérience utilisateur optimale',
      features: ['Maquettes', 'Prototypes', 'Design system']
    },
    {
      icon: 'ri-shopping-cart-line',
      title: 'E-commerce',
      description: 'Développement de boutiques en ligne complètes avec paiement sécurisé et gestion de stock',
      features: ['Panier', 'Paiement', 'Administration']
    },
    {
      icon: 'ri-dashboard-line',
      title: 'Tableaux de Bord',
      description: 'Création de dashboards interactifs avec visualisation de données et analytics en temps réel',
      features: ['Analytics', 'Graphiques', 'Rapports']
    },
    {
      icon: 'ri-rocket-line',
      title: 'Optimisation',
      description: 'Amélioration des performances, SEO et accessibilité pour un site plus rapide et mieux référencé',
      features: ['Performance', 'SEO', 'Accessibilité']
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance',
      description: 'Support technique, mises à jour et évolution de vos applications web existantes',
      features: ['Support 24/7', 'Mises à jour', 'Évolutions']
    }
  ]

  return (
    <section className={styles.services} id="services">
      <div className="container">
        <h2 className="section-title">Mes Services</h2>
        
        <p className={styles.subtitle}>
          Des solutions web complètes adaptées à vos besoins
        </p>
        
        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div 
              key={index} 
              className={styles.serviceCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.serviceIcon}>
                <i className={service.icon}></i>
                <div className={styles.iconGlow}></div>
              </div>
              
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              
              <p className={styles.serviceDescription}>{service.description}</p>
              
              <ul className={styles.featuresList}>
                {service.features.map((feature, i) => (
                  <li key={i}>
                    <i className="ri-check-line"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <div className={styles.serviceFooter}>
                <a href="#contact" className={styles.serviceLink}>
                  <span>En savoir plus</span>
                  <i className="ri-arrow-right-line"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.processSection}>
          <h3 className={styles.processTitle}>Mon Processus de Travail</h3>
          
          <div className={styles.processSteps}>
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>01</div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <i className="ri-discuss-line"></i>
                </div>
                <h4>Consultation</h4>
                <p>Écoute de vos besoins et définition du projet</p>
              </div>
            </div>
            
            <div className={styles.stepConnector}></div>
            
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>02</div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <i className="ri-pencil-ruler-2-line"></i>
                </div>
                <h4>Conception</h4>
                <p>Design des maquettes et architecture technique</p>
              </div>
            </div>
            
            <div className={styles.stepConnector}></div>
            
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>03</div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <i className="ri-code-box-line"></i>
                </div>
                <h4>Développement</h4>
                <p>Codage et intégration des fonctionnalités</p>
              </div>
            </div>
            
            <div className={styles.stepConnector}></div>
            
            <div className={styles.processStep}>
              <div className={styles.stepNumber}>04</div>
              <div className={styles.stepContent}>
                <div className={styles.stepIcon}>
                  <i className="ri-rocket-2-line"></i>
                </div>
                <h4>Déploiement</h4>
                <p>Mise en ligne et formation à l'utilisation</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}