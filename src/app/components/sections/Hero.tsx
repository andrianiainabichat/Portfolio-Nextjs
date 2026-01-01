'use client'

import { useEffect, useState } from 'react'
import styles from './Hero.module.css'
import { useTypewriter } from '@/hooks/useTypewriter'

export default function Hero() {
    const [mounted, setMounted] = useState(false)
    
    // Animation du titre dynamique
    const { text, isTyping } = useTypewriter(
      ['Développeur Frontend', 'Expert React / Next.js', 'UI/UX Designer'],
      80,
      2500
    )
  
    useEffect(() => {
      setMounted(true)
    }, [])

  return (
    <section className={styles.hero} id="home">
      <div className={styles.backgroundEffects}>
        <div className={styles.redGlow}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
        <div className={styles.particle}></div>
      </div>

      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={`${styles.heroText} ${mounted ? styles.fadeIn : ''}`}>
            <div className={styles.greeting}>
              <span className={styles.wave}>👋</span>
              <span>Bonjour, je suis</span>
            </div>
            
            <h1 className={styles.name}>
              Andrianiaina Florin <span className={styles.highlight}>Bichat</span>
            </h1>
            <br />
            <div className={styles.titleWrapper}>
              <h2 className={styles.title}>
                <span className={styles.dynamicText}>{text}</span>
                <span className={`${styles.cursor} ${!isTyping ? styles.blink : ''}`}>|</span>
              </h2>
            </div>
            
            <p className={styles.description}>
              Étudiant en 3ème année Licence Professionnelle à l'ENI Toliara, 
              passionné par la création d'expériences web modernes et performantes.
            </p>
            
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statNumber}>3+</span>
                <span className={styles.statLabel}>Années d'études</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>5+</span>
                <span className={styles.statLabel}>Projets réalisés</span>
              </div>
              <div className={styles.statDivider}></div>
              <div className={styles.stat}>
                <span className={styles.statNumber}>100%</span>
                <span className={styles.statLabel}>Passion</span>
              </div>
            </div>
            
            <div className={styles.ctaButtons}>
              <a href="#projects" className={styles.btnPrimary}>
                <span>Voir mes projets</span>
                <i className="ri-arrow-right-line"></i>
              </a>
              <a href="/CV_Andrianiaina_Florin.pdf" 
                download="CV_Andrianiaina_Florin.pdf" 
                className={styles.btnSecondary}
              >
                <i className="ri-download-line"></i>
                <span>Télécharger mon CV</span>
              </a>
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
              <a href="mailto:andrianiainabichat@gmail.com" className={styles.socialLink}>
                <i className="ri-mail-fill"></i>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                <i className="ri-facebook-circle-fill"></i>
              </a>
            </div>
          </div>
          </div>
          
          <div className={`${styles.heroImage} ${mounted ? styles.fadeIn : ''}`}>
            <div className={styles.imageWrapper}>
              <div className={styles.morphingBorder}></div>
              <div className={styles.imageContainer}>
                <img 
                  src="/avatar-images/Bichat.png" 
                  alt="Andrianiaina Florin Bichat"
                  className={styles.profileImage}
                />
              </div>
              <div className={styles.glowEffect}></div>
            </div>
            
            <div className={styles.floatingBadge} style={{ top: '10%', right: '-10%' }}>
              <i className="ri-reactjs-line"></i>
              <span>React</span>
            </div>
            
            <div className={styles.floatingBadge} style={{ bottom: '20%', left: '-10%' }}>
              <i className="ri-file-code-line"></i>
              <span>TypeScript</span>
            </div>
            
            <div className={styles.floatingBadge} style={{ top: '50%', right: '-5%' }}>
              <i className="ri-code-s-slash-line"></i>
              <span>Next.js</span>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  )
}