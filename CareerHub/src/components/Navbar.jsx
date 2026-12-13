import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BriefcaseBusiness, Menu, X, UserRound } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('careerhub_user') || 'null')
  const links = [['Accueil', '/'], ['Offres d’emploi', '/jobs'], ['Entreprises', '/#companies'], ['Conseils carrière', '/#tips']]
  return <header className="site-header">
    <div className="container nav-wrap">
      <Link to="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark"><BriefcaseBusiness size={20}/></span><span>career<span>hub</span></span></Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        {links.map(([label, path]) => <NavLink key={label} to={path} onClick={() => setOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="nav-actions">
        {user ? <button className="btn btn-outline btn-small" onClick={() => navigate('/dashboard')}><UserRound size={16}/> Mon espace</button> : <><Link className="login-link" to="/login">Connexion</Link><Link className="btn btn-primary btn-small" to="/register">Créer un compte</Link></>}
      </div>
    </div>
  </header>
}
