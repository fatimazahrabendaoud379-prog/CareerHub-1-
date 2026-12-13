import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Sparkles, ShieldCheck, Zap, Users, TrendingUp, Search } from 'lucide-react'
import SearchBar from '../components/SearchBar'
import JobCard from '../components/JobCard'
import { jobs, companies } from '../data/jobs'

export default function Home() {
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const navigate = useNavigate()
  const categories = [{icon:'💻',name:'Technologie',count:'124 offres'},{icon:'🎨',name:'Design',count:'48 offres'},{icon:'📊',name:'Data & Analyse',count:'36 offres'},{icon:'📣',name:'Marketing',count:'57 offres'},{icon:'🤝',name:'Ressources humaines',count:'29 offres'}]
  function search() { navigate(`/jobs?q=${encodeURIComponent(query)}&location=${encodeURIComponent(location)}`) }
  return <>
    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="container hero-grid">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> VOTRE CARRIÈRE, VOTRE AVENIR</div><h1>Le talent mérite<br/>la bonne <span>opportunité.</span></h1><p className="hero-text">Découvrez des offres qui vous ressemblent. Trouvez l’équipe qui fera grandir vos ambitions.</p>
          <SearchBar query={query} setQuery={setQuery} location={location} setLocation={setLocation} onSearch={search}/>
          <div className="hero-proof"><div className="avatar-stack"><i>Y</i><i>M</i><i>A</i><i>+</i></div><span><strong>2 500+</strong> candidats ont trouvé leur voie</span></div>
        </div>
        <div className="hero-visual"><div className="visual-glow"/><div className="hero-image-card"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt="Équipe professionnelle qui collabore"/><div className="image-caption"><span className="caption-dot"/> Des équipes qui vous ressemblent</div></div><div className="floating-card float-top"><span className="float-icon"><TrendingUp size={19}/></span><div><strong>+32%</strong><small>de nouvelles opportunités</small></div></div><div className="floating-card float-bottom"><span className="mini-check">✓</span><div><strong>Candidature envoyée !</strong><small>Votre prochain chapitre approche</small></div></div></div>
      </div>
      <div className="container hero-stats"><div><strong>1 200+</strong><span>Offres disponibles</span></div><div><strong>350+</strong><span>Entreprises partenaires</span></div><div><strong>8 000+</strong><span>Talents accompagnés</span></div></div>
    </section>
    <section className="section container" id="categories"><div className="section-heading"><div><div className="eyebrow">EXPLOREZ VOS POSSIBILITÉS</div><h2>Un univers d’opportunités</h2><p>Le bon poste se trouve peut-être dans votre prochaine recherche.</p></div><Link className="text-link" to="/jobs">Toutes les catégories <ArrowRight size={17}/></Link></div><div className="category-grid">{categories.map(c=><Link to={`/jobs?category=${encodeURIComponent(c.name)}`} className="category-card" key={c.name}><span className="category-emoji">{c.icon}</span><strong>{c.name}</strong><small>{c.count}</small><ArrowUpRight className="category-arrow" size={18}/></Link>)}</div></section>
    <section className="section section-soft"><div className="container"><div className="section-heading"><div><div className="eyebrow">SÉLECTION CAREERHUB</div><h2>Les offres à ne pas manquer</h2><p>Des opportunités sélectionnées pour faire avancer votre carrière.</p></div><Link className="text-link" to="/jobs">Voir toutes les offres <ArrowRight size={17}/></Link></div><div className="jobs-grid">{jobs.slice(0,3).map(job=><JobCard key={job.id} job={job}/>)}</div></div></section>
    <section className="section container" id="companies"><div className="section-heading centered"><div className="eyebrow">ILS NOUS FONT CONFIANCE</div><h2>Des entreprises qui recrutent</h2><p>Rejoignez des équipes ambitieuses et faites la différence.</p></div><div className="company-strip">{companies.map(c=><div className="company-pill" key={c.name}><span className={`company-logo small ${c.color}`}>{c.logo}</span><div><strong>{c.name}</strong><small>{c.openings} postes ouverts</small></div></div>)}</div></section>
    <section className="cta-section container"><div className="cta-box"><div><div className="eyebrow light-eyebrow">PRÊT(E) À PASSER À L’ACTION ?</div><h2>Votre prochaine aventure<br/>professionnelle commence ici.</h2><p>Créez votre profil et faites le premier pas vers de nouvelles possibilités.</p><Link className="btn btn-white" to="/register">Créer mon profil <ArrowRight size={17}/></Link></div><div className="cta-decoration"><div className="cta-ring ring-a"/><div className="cta-ring ring-b"/><BriefcaseGraphic/></div></div></section>
  </>
}
function BriefcaseGraphic(){return <div className="cta-case">✦</div>}
