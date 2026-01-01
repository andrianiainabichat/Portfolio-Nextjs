'use client'

import styles from './About.module.css'

export default function About() {
  const skills = [
    { name: 'React.js', icon: 'ri-reactjs-line' },
    { name: 'Next.js', icon: 'ri-pages-line' },
    { name: 'JavaScript', icon: 'ri-javascript-fill' },
    { name: 'TypeScript', icon: 'ri-file-code-line' },
    { name: 'HTML/CSS', icon: 'ri-html5-fill' },
    { name: 'Tailwind CSS', icon: 'ri-css3-fill' },
    { name: 'Git/GitHub', icon: 'ri-github-fill' },
    { name: 'API REST', icon: 'ri-links-line' }
  ]

  const education = [
    {
      school: 'ENI - École Nationale d\'Informatique',
      degree: 'Licence Professionnelle en Informatique',
      year: '2023 - 2026',
      location: 'Toliara, Madagascar',
      description: '3ème année - Spécialisation en développement web et applications'
    }
  ]

  return (
    <section className={styles.about} id="about">
      <div className="container">
        <h2 className="section-title">À Propos de Moi</h2>
        
        <div className={styles.aboutContent}>
          <div className={styles.aboutLeft}>
            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <i className="ri-user-line"></i>
                <h3>Profil</h3>
              </div>
              <div className={styles.cardBody}>
                <p>
                  Passionné par le développement web moderne, je suis actuellement en 3ème année 
                  de Licence Professionnelle à l'ENI Toliara. Mon objectif est de créer des 
                  expériences web innovantes et performantes qui répondent aux besoins des utilisateurs.
                </p>
                <br />
                <div className={styles.infoList}>
                  <div className={styles.infoItem}>
                    <i className="ri-user-3-line"></i>
                    <div>
                      <span className={styles.infoLabel}>Nom</span>
                      <span className={styles.infoValue}>Andrianiaina Florin Bichat</span>
                    </div>
                  </div>
                  
                  <div className={styles.infoItem}>
                    <i className="ri-mail-line"></i>
                    <div>
                      <span className={styles.infoLabel}>Email</span>
                      <span className={styles.infoValue}>andrianiainabichat@gmail.com</span>
                    </div>
                  </div>
                  
                  <div className={styles.infoItem}>
                    <i className="ri-phone-line"></i>
                    <div>
                      <span className={styles.infoLabel}>Téléphone</span>
                      <span className={styles.infoValue}>034 77 678 52</span>
                    </div>
                  </div>
                  
                  <div className={styles.infoItem}>
                    <i className="ri-map-pin-line"></i>
                    <div>
                      <span className={styles.infoLabel}>Localisation</span>
                      <span className={styles.infoValue}>Toliara, Madagascar</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className={styles.educationCard}>
              <div className={styles.cardHeader}>
                <i className="ri-graduation-cap-line"></i>
                <h3>Formation</h3>
              </div>
              <div className={styles.cardBody}>
                {education.map((edu, index) => (
                  <div key={index} className={styles.educationItem}>
                    <div className={styles.eduIcon}>
                      <i className="ri-book-open-line"></i>
                    </div>
                    <div className={styles.eduContent}>
                      <h4>{edu.degree}</h4>
                      <p className={styles.schoolName}>{edu.school}</p>
                      <p className={styles.eduDescription}>{edu.description}</p>
                      <div className={styles.eduMeta}>
                        <span className={styles.eduYear}>
                          <i className="ri-calendar-line"></i>
                          {edu.year}
                        </span>
                        <span className={styles.eduLocation}>
                          <i className="ri-map-pin-2-line"></i>
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className={styles.aboutRight}>
            <div className={styles.skillsCard}>
              <div className={styles.cardHeader}>
                <i className="ri-code-box-line"></i>
                <h3>Compétences Techniques</h3>
              </div>
              <div className={styles.cardBody}>
                <div className={styles.skillsGrid}>
                  {skills.map((skill, index) => (
                    <div key={index} className={styles.skillItem}>
                      <div className={styles.skillHeader}>
                        <div className={styles.skillInfo}>
                          <i className={skill.icon}></i>
                          <span className={styles.skillName}>{skill.name}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className={styles.highlightsCard}>
              <div className={styles.highlightsGrid}>
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}>
                    <i className="ri-lightbulb-line"></i>
                  </div>
                  <h4>Créativité</h4>
                  <p>Design moderne et interfaces intuitives</p>
                </div>
                
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}>
                    <i className="ri-speed-line"></i>
                  </div>
                  <h4>Performance</h4>
                  <p>Optimisation et rapidité d'exécution</p>
                </div>
                
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}>
                    <i className="ri-smartphone-line"></i>
                  </div>
                  <h4>Responsive</h4>
                  <p>Adaptation à tous les écrans</p>
                </div>
                
                <div className={styles.highlightItem}>
                  <div className={styles.highlightIcon}>
                    <i className="ri-code-s-slash-line"></i>
                  </div>
                  <h4>Code Propre</h4>
                  <p>Standards et bonnes pratiques</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}