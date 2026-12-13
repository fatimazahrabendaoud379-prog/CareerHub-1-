import { Link } from 'react-router-dom'
import { BriefcaseBusiness, Linkedin, Instagram, Twitter } from 'lucide-react'
export default function Footer() {
  return <footer className="footer">
    <div className="container footer-grid">
      <div><Link to="/" className="brand brand-light"><span className="brand-mark"><BriefcaseBusiness size={20}/></span><span>career<span>hub</span></span></Link><p>Le prochain chapitre de votre carrière commence ici.</p><div className="socials"><a href="#linkedin" aria-label="LinkedIn"><Linkedin/></a><a href="#instagram" aria-label="Instagram"><Instagram/></a><a href="#twitter" aria-label="Twitter"><Twitter/></a></div></div>
      <div><h4>Pour les candidats</h4><Link to="/jobs">Trouver un emploi</Link><Link to="/dashboard">Mon espace</Link><Link to="/saved">Offres sauvegardées</Link></div>
      <div><h4>Pour les recruteurs</h4><Link to="/recruiter">Espace recruteur</Link><Link to="/post-job">Publier une offre</Link><a href="#talents">Découvrir les talents</a></div>
      <div><h4>CareerHub</h4><a href="#about">À propos</a><a href="#contact">Contact</a><a href="#privacy">Confidentialité</a></div>
    </div>
    <div className="container footer-bottom"><span>© 2026 CareerHub. Tous droits réservés.</span><span>Fait pour donner un nouvel élan à votre carrière.</span></div>
  </footer>
}
