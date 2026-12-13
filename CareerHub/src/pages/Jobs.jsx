import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search, X } from 'lucide-react'
import JobCard from '../components/JobCard'
import { jobs } from '../data/jobs'

export default function Jobs() {
  const [params] = useSearchParams()
  const [query,setQuery] = useState(params.get('q') || '')
  const [location,setLocation] = useState(params.get('location') || '')
  const [type,setType] = useState('Tous')
  const [category,setCategory] = useState(params.get('category') || 'Toutes')
  const [sort,setSort] = useState('recent')
  const filtered = useMemo(()=>jobs.filter(j=>(!query || `${j.title} ${j.company} ${j.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase())) && (!location || j.location.toLowerCase().includes(location.toLowerCase())) && (type==='Tous'||j.type===type) && (category==='Toutes'||j.category===category || (category==='Data & Analyse'&&j.category==='Data'))).sort((a,b)=>sort==='company'?a.company.localeCompare(b.company):a.id-b.id),[query,location,type,category,sort])
  return <main className="page-shell"><div className="container"><div className="page-intro"><div className="eyebrow">VOTRE PROCHAINE ÉTAPE</div><h1>Trouvez l’offre qui <span>vous correspond.</span></h1><p>Explorez les opportunités et donnez un nouvel élan à votre carrière.</p></div>
    <div className="jobs-layout"><aside className="filter-panel"><div className="filter-title"><strong><SlidersHorizontal size={18}/> Filtres</strong><button onClick={()=>{setQuery('');setLocation('');setType('Tous');setCategory('Toutes')}}>Réinitialiser</button></div><label className="filter-label">Mot-clé<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ex. développeur"/></label><label className="filter-label">Localisation<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="Ex. Casablanca"/></label><div className="filter-label">Type de contrat{['Tous','CDI','Stage','Freelance'].map(t=><label className="check-row" key={t}><input type="radio" name="type" checked={type===t} onChange={()=>setType(t)}/>{t}</label>)}</div><div className="filter-label">Domaine{['Toutes','Technologie','Design','Data','Marketing','Ressources humaines'].map(c=><label className="check-row" key={c}><input type="radio" name="category" checked={category===c} onChange={()=>setCategory(c)}/>{c}</label>)}</div></aside>
    <div className="results-area"><div className="results-toolbar"><div><strong>{filtered.length} offres</strong><span> correspondent à votre recherche</span></div><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Trier les offres"><option value="recent">Plus récentes</option><option value="company">Entreprise (A–Z)</option></select></div>{filtered.length ? <div className="jobs-grid results-grid">{filtered.map(job=><JobCard key={job.id} job={job}/>)}</div> : <div className="empty-state"><Search size={32}/><h3>Aucune offre trouvée</h3><p>Essayez de modifier vos mots-clés ou vos filtres.</p><button className="btn btn-primary" onClick={()=>{setQuery('');setLocation('');setType('Tous');setCategory('Toutes')}}>Effacer les filtres</button></div>}</div></div></div></main>
}
