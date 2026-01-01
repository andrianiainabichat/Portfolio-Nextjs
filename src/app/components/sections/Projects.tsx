'use client'

import { useState } from 'react'
import styles from './Projects.module.css'

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')
  
  const projects = [
    {
      id: 1,
      title: 'Plateforme Freelance',
      category: 'web',
      description: 'Plateforme complète de mise en relation entre freelances et clients avec système de paiement intégré',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      tags: ['React', 'Next.js', 'Node.js', 'MongoDB'],
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: 'Site Vitrine Corporate',
      category: 'web',
      description: 'Site web moderne et responsive pour une entreprise avec animations avancées et CMS intégré',
      image: 'https://images.unsplash.com/photo-1517292987719-0369a794ec0f?w=800&h=600&fit=crop',
      tags: ['Next.js', 'Tailwind', 'Framer Motion'],
      link: '#',
      github: '#'
    },
    {
      id: 3,
      title: 'Portfolio ENI',
      category: 'design',
      description: 'Portfolio interactif pour l\'ENI avec galerie de projets étudiants et système de filtrage',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      tags: ['React', 'TypeScript', 'CSS Modules'],
      link: '#',
      github: '#'
    },
    {
      id: 4,
      title: 'E-commerce Fashion',
      category: 'web',
      description: 'Boutique en ligne avec panier, paiement sécurisé et gestion des stocks en temps réel',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=600&fit=crop',
      tags: ['Next.js', 'Stripe', 'Prisma', 'PostgreSQL'],
      link: '#',
      github: '#'
    },
    {
      id: 5,
      title: 'Gestion de Stock',
      category: 'app',
      description: 'Application de gestion de stock avec dashboard analytique et génération de rapports',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tags: ['React', 'Chart.js', 'Express', 'MySQL'],
      link: '#',
      github: '#'
    },
    {
      id: 6,
      title: 'Dashboard Analytique', // J'ai légèrement modifié le titre pour éviter le doublon avec l'id 5
      category: 'app',
      description: 'Interface de visualisation de données en temps réel avec graphiques interactifs et filtres avancés',
      image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=800&h=600&auto=format&fit=crop',
      tags: ['Next.js', 'D3.js', 'Firebase'],
      link: '#',
      github: '#'
    }
  ]
  
  const categories = [
    { id: 'all', name: 'Tous les projets', icon: 'ri-apps-line' },
    { id: 'web', name: 'Web Apps', icon: 'ri-global-line' },
    { id: 'app', name: 'Applications', icon: 'ri-smartphone-line' },
    { id: 'design', name: 'Design', icon: 'ri-palette-line' }
  ]
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <h2 className="section-title">Mes Projets</h2>
        
        <p className={styles.subtitle}>
          Découvrez une sélection de mes réalisations récentes en développement web
        </p>
        
        <div className={styles.filters}>
          {categories.map(category => (
            <button
              key={category.id}
              className={`${styles.filterBtn} ${activeFilter === category.id ? styles.active : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              <i className={category.icon}></i>
              <span>{category.name}</span>
            </button>
          ))}
        </div>
        
        <div className={styles.projectsGrid}>
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={styles.projectCard}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={styles.projectImage}>
                <img src={project.image} alt={project.title} />
                <div className={styles.projectOverlay}>
                  <div className={styles.projectLinks}>
                    <a href={project.link} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                      <i className="ri-external-link-line"></i>
                      <span>Voir le projet</span>
                    </a>
                    <a href={project.github} className={styles.projectLink} target="_blank" rel="noopener noreferrer">
                      <i className="ri-github-line"></i>
                      <span>Code source</span>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className={styles.projectContent}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                
                <div className={styles.projectTags}>
                  {project.tags.map((tag, i) => (
                    <span key={i} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.ctaSection}>
          <h3>Vous avez un projet en tête ?</h3>
          <p>Travaillons ensemble pour le concrétiser</p>
          <a href="#contact" className={styles.ctaButton}>
            <span>Discutons-en</span>
            <i className="ri-arrow-right-line"></i>
          </a>
        </div>
      </div>
    </section>
  )
}