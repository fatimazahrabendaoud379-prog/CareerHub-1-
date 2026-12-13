import { MapPin, Clock3, Bookmark, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function JobCard({ job }) {
  const [saved, setSaved] = useState((JSON.parse(localStorage.getItem('careerhub_saved') || '[]')).includes(job.id))
  function toggleSave() {
    const current = JSON.parse(localStorage.getItem('careerhub_saved') || '[]')
    const next = saved ? current.filter(id => id !== job.id) : [...current, job.id]
    localStorage.setItem('careerhub_saved', JSON.stringify(next))
    setSaved(!saved)
  }
  return <article className="job-card">
    <div className="job-card-top"><div className={`company-logo ${job.color}`}>{job.logo}</div><button className={saved ? 'icon-btn saved' : 'icon-btn'} onClick={toggleSave} aria-label="Sauvegarder l’offre"><Bookmark size={18} fill={saved ? 'currentColor' : 'none'}/></button></div>
    <div className="job-company">{job.company} {job.featured && <span className="verified">✓</span>}</div>
    <h3><Link to={`/jobs/${job.id}`}>{job.title}</Link></h3>
    <div className="job-meta"><span><MapPin size={15}/>{job.location}</span><span><Clock3 size={15}/>{job.type}</span></div>
    <div className="job-card-bottom"><div><strong>{job.salary}</strong><small>{job.posted}</small></div><Link className="round-arrow" to={`/jobs/${job.id}`} aria-label="Voir l’offre"><ArrowUpRight size={18}/></Link></div>
  </article>
}
