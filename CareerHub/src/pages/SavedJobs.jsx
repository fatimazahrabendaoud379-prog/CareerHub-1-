import { Bookmark } from 'lucide-react'
import { jobs } from '../data/jobs'
import JobCard from '../components/JobCard'
import { Link } from 'react-router-dom'
export default function SavedJobs(){const ids=JSON.parse(localStorage.getItem('careerhub_saved')||'[]'),list=jobs.filter(j=>ids.includes(j.id));return <main className="page-shell"><div className="container"><div className="page-intro"><div className="eyebrow">VOS FAVORIS</div><h1>Offres sauvegardées</h1><p>Retrouvez ici les opportunités que vous souhaitez garder à portée de main.</p></div>{list.length?<div className="jobs-grid">{list.map(j=><JobCard key={j.id} job={j}/>)}</div>:<div className="empty-state"><Bookmark size={34}/><h3>Aucune offre sauvegardée pour le moment</h3><p>Gardez vos offres préférées en cliquant sur le marque-page.</p><Link to="/jobs" className="btn btn-primary">Explorer les offres</Link></div>}</div></main>}
