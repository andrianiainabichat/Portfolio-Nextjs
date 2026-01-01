'use client'

import { useEffect, useState } from 'react'
import styles from './Loader.module.css'

export default function Loader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (!loading) return null

  return (
    <div className={styles.loader}>
      <div className={styles.loaderContent}>
        <div className={styles.logo}>
          <span className={styles.logoText}>AFB</span>
          <span className={styles.logoDot}>.</span>
        </div>
        
        <div className={styles.spinner}>
          <div className={styles.spinnerRing}></div>
          <div className={styles.spinnerRing}></div>
          <div className={styles.spinnerRing}></div>
        </div>
        
        <p className={styles.loadingText}>Chargement du portfolio...</p>
      </div>
    </div>
  )
}