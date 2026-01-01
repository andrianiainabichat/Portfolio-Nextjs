import type { Metadata } from 'next'
import './globals.css'
import Navigation from './components/layout/Navigation'
import Footer from './components/layout/Footer'
import Loader from './components/shared/Loader'
import NavLinks from './components/shared/NavLink'

export const metadata: Metadata = {
  // Correction de l'avertissement Next.js 14
  metadataBase: new URL('http://localhost:3000'), 
  title: 'Andrianiaina Florin Bichat | Développeur Frontend React/Next.js',
  description: "Portfolio professionnel de Andrianiaina Florin Bichat, développeur Frontend spécialisé en React et Next.js. Étudiant en 3ème année Licence Professionnelle à l'ENI Toliara.",
  keywords: 'développeur, frontend, react, nextjs, portfolio, ENI, Toliara, Madagascar',
  authors: [{ name: 'Andrianiaina Florin Bichat' }],
  openGraph: {
    title: 'Andrianiaina Florin Bichat | Développeur Frontend',
    description: 'Portfolio professionnel - Développeur Frontend React/Next.js',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        {/* Importation de Remix Icon pour vos icônes (Contact, Footer, Boutons) */}
        <link
          href="https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css"
          rel="stylesheet"
        />
        {/* Importation d'une police élégante pour le titre (Optionnel) */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        <Loader />
        <Navigation />
        <NavLinks />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}