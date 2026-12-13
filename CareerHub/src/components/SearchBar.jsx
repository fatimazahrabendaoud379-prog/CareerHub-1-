import { Search, MapPin } from 'lucide-react'
export default function SearchBar({ query, setQuery, location, setLocation, onSearch }) {
  return <form className="search-panel" onSubmit={e => { e.preventDefault(); onSearch?.() }}>
    <label className="search-field"><Search size={20}/><span className="sr-only">Métier ou mot-clé</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Intitulé de poste, compétence ou entreprise"/></label>
    <span className="search-divider"/>
    <label className="search-field location-field"><MapPin size={20}/><span className="sr-only">Ville</span><input value={location} onChange={e => setLocation(e.target.value)} placeholder="Ville ou région"/></label>
    <button className="btn btn-primary search-submit" type="submit"><Search size={17}/> Rechercher</button>
  </form>
}
