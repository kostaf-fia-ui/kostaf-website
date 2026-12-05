import type studentSeed from '../../data/studentCornerContent.json'
import type taxploreSeed from '../../data/taxploreContent.json'
import { StudentCornerCompetitionEditor } from './StudentCornerCompetitionEditor'

export type StudentContent = typeof studentSeed
export type TaxploreContent = typeof taxploreSeed

type StudentProps = { value: StudentContent; onChange: (value: StudentContent) => void }
type TaxploreProps = { value: TaxploreContent; onChange: (value: TaxploreContent) => void }

export function StudentCornerEditor({ value, onChange }: StudentProps) {
  function updateResource(index: number, patch: Partial<StudentContent['resources'][number]>) {
    onChange({ ...value, resources: value.resources.map((resource, i) => i === index ? { ...resource, ...patch } : resource) })
  }
  return <div className="admin-workspace">
    <div className="admin-heading"><span>PAGE CONTENT</span><h1>Student Corner</h1><p>Edit the introduction, three resource folders, their photos, and links.</p></div>
    <div className="admin-panel"><h2>Page header</h2>
      <label>Introduction<textarea value={value.heroDescription} onChange={(e) => onChange({ ...value, heroDescription: e.target.value })} /></label>
      <label>Header photo path<input value={value.heroImage} onChange={(e) => onChange({ ...value, heroImage: e.target.value })} /></label>
      <label>Photo alt text<input value={value.heroImageAlt} onChange={(e) => onChange({ ...value, heroImageAlt: e.target.value })} /></label>
      <label>Photo caption<input value={value.heroCaption} onChange={(e) => onChange({ ...value, heroCaption: e.target.value })} /></label>
    </div>
    {value.resources.map((resource, index) => <div className="admin-panel" key={resource.id}>
      <h2>{resource.name}</h2>
      <div className="admin-mini-grid">
        <label>Name<input value={resource.name} onChange={(e) => updateResource(index, { name: e.target.value })} /></label>
        <label>Short description<input value={resource.description} onChange={(e) => updateResource(index, { description: e.target.value })} /></label>
      </div>
      <label>Introduction<textarea value={resource.intro} onChange={(e) => updateResource(index, { intro: e.target.value })} /></label>
      <div className="admin-mini-grid">
        <label>Photo filename <small>In /assets/home/</small><input value={resource.photo} onChange={(e) => updateResource(index, { photo: e.target.value })} /></label>
        <label>Photo alt text<input value={resource.photoAlt} onChange={(e) => updateResource(index, { photoAlt: e.target.value })} /></label>
      </div>
      <h3>Links</h3>
      {resource.links.map((link, linkIndex) => <div className="admin-resource-editor" key={linkIndex}>
        <label>Title<input value={link.title} onChange={(e) => updateResource(index, { links: resource.links.map((item, i) => i === linkIndex ? { ...item, title: e.target.value } : item) })} /></label>
        <label>Label<input value={link.label} onChange={(e) => updateResource(index, { links: resource.links.map((item, i) => i === linkIndex ? { ...item, label: e.target.value } : item) })} /></label>
        <label className="admin-wide">URL<input value={link.url} onChange={(e) => updateResource(index, { links: resource.links.map((item, i) => i === linkIndex ? { ...item, url: e.target.value } : item) })} /></label>
        <button className="admin-text-button" onClick={() => updateResource(index, { links: resource.links.filter((_, i) => i !== linkIndex) })}>Remove link</button>
      </div>)}
      <button className="admin-add-button" onClick={() => updateResource(index, { links: [...resource.links, { title: '', label: '', url: '' }] })}>+ Add link</button>
    </div>)}
    <StudentCornerCompetitionEditor value={value} onChange={onChange} />
  </div>
}

export function TaxploreEditor({ value, onChange }: TaxploreProps) {
  return <div className="admin-workspace">
    <div className="admin-heading"><span>PROGRAM PAGE</span><h1>Taxplore UI</h1><p>Manage the page copy, poster artwork, and destinations. Upload new artwork to /public/assets first.</p></div>
    <div className="admin-panel"><h2>Page header</h2>
      <label>Title<input value={value.title} onChange={(e) => onChange({ ...value, title: e.target.value })} /></label>
      <label>Category<input value={value.category} onChange={(e) => onChange({ ...value, category: e.target.value })} /></label>
      <label>Description<textarea value={value.description} onChange={(e) => onChange({ ...value, description: e.target.value })} /></label>
      <label>Header logo path<input value={value.headerLogo} onChange={(e) => onChange({ ...value, headerLogo: e.target.value })} /></label>
    </div>
    <div className="admin-panel"><h2>Poster artwork</h2>
      {([['logo', 'Taxplore logo'], ['welcomePoster', 'Welcome poster'], ['mainPoster', 'Main poster'], ['contactPoster', 'Contact poster']] as const).map(([field, label]) => <label key={field}>{label}<input value={value[field]} onChange={(e) => onChange({ ...value, [field]: e.target.value })} /></label>)}
    </div>
    <div className="admin-panel"><h2>Competition buttons</h2>
      {value.competitions.map((item, index) => <div className="admin-resource-editor" key={item.className}>
        <strong>{item.name}</strong>
        <label>Name<input value={item.name} onChange={(e) => onChange({ ...value, competitions: value.competitions.map((c, i) => i === index ? { ...c, name: e.target.value } : c) })} /></label>
        <label>Image path<input value={item.image} onChange={(e) => onChange({ ...value, competitions: value.competitions.map((c, i) => i === index ? { ...c, image: e.target.value } : c) })} /></label>
        <label>Destination path<input value={item.to} onChange={(e) => onChange({ ...value, competitions: value.competitions.map((c, i) => i === index ? { ...c, to: e.target.value } : c) })} /></label>
      </div>)}
    </div>
    <div className="admin-panel"><h2>Event buttons</h2>
      {value.events.map((item, index) => <div className="admin-resource-editor" key={index}>
        <strong>{item.name}</strong>
        <label>Name<input value={item.name} onChange={(e) => onChange({ ...value, events: value.events.map((event, i) => i === index ? { ...event, name: e.target.value } : event) })} /></label>
        <label>Image path<input value={item.image} onChange={(e) => onChange({ ...value, events: value.events.map((event, i) => i === index ? { ...event, image: e.target.value } : event) })} /></label>
        <label>Destination path<input value={item.to} onChange={(e) => onChange({ ...value, events: value.events.map((event, i) => i === index ? { ...event, to: e.target.value } : event) })} /></label>
      </div>)}
    </div>
  </div>
}
