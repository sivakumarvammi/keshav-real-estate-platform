import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDownRight, ArrowRight, Building2, CheckCircle2, ChevronRight, MapPin, MessageCircle, Phone, Search, ShieldCheck, Share2, Compass, Clock3 } from 'lucide-react'
import { PropertyImage } from '../../components/PropertyImage'
import { ProjectTrustBadges } from '../../components/ProjectTrustBadges'
import { businessConfig, phoneHref, whatsappHref } from '../../config/business'
import { publishedProjects, projectPhotoAttribution } from '../../data/publishedProjects'
import type { Project, ProjectSource, ProjectStage } from '../../types'
import { supabase } from '../../services/supabase/client'

function WhatsAppLink({ project, message = 'Hello, I would like to know more about Keshav Projects' }: { project?: Project; message?: string }) {
  const body = project ? `${message} — ${project.name}, ${project.location}` : message
  return <a className="button whatsapp" href={whatsappHref(body)} target="_blank" rel="noreferrer"><MessageCircle size={18} />WhatsApp</a>
}

function sourceLabel(source?: ProjectSource) {
  if (source === 'OWN') return 'Own project'
  if (source === 'BROKERAGE') return 'Brokerage listing'
  return 'Listing details to confirm'
}
function stageLabel(stage?: ProjectStage) {
  if (stage === 'UPCOMING') return 'Upcoming'
  if (stage === 'ONGOING') return 'Ongoing'
  if (stage === 'COMPLETED') return 'Completed'
  return 'Stage to confirm'
}

function useProjectMetadata(project?: Project) {
  useEffect(() => {
    if (!project) return

    const previousTitle = document.title
    const metadata = [
      { selector: 'meta[name="description"]', attribute: 'name', key: 'description', content: project.description.slice(0, 155) },
      { selector: 'meta[property="og:title"]', attribute: 'property', key: 'og:title', content: `${project.name} | Keshav Projects` },
      { selector: 'meta[property="og:description"]', attribute: 'property', key: 'og:description', content: project.description.slice(0, 155) },
      { selector: 'meta[property="og:image"]', attribute: 'property', key: 'og:image', content: project.cover_image },
      { selector: 'meta[property="og:url"]', attribute: 'property', key: 'og:url', content: window.location.href },
    ]
    const changed = metadata.map(item => {
      let element = document.head.querySelector<HTMLMetaElement>(item.selector)
      const created = !element
      if (!element) {
        element = document.createElement('meta')
        element.setAttribute(item.attribute, item.key)
        document.head.append(element)
      }
      const previousContent = element.content
      element.content = item.content
      return { element, created, previousContent }
    })

    document.title = `${project.name} | Keshav Projects`
    return () => {
      document.title = previousTitle
      changed.forEach(({ element, created, previousContent }) => {
        if (created) element.remove()
        else element.content = previousContent
      })
    }
  }, [project])
}

function ProjectCard({ project }: { project: Project }) {
  return <article className="listing-card">
    <Link className="listing-card-image" to={`/projects/${project.slug}`} aria-label={`View ${project.name}`}>
      <PropertyImage src={project.cover_image} alt={`${project.name} — project image from the existing Keshav Projects website gallery`} aspectRatio="1.55 / 1" loading="lazy" badge="Published project photo" />
      <span className="listing-type-pill">{sourceLabel(project.sourceType)}</span>
    </Link>
    <div className="listing-card-content">
      <div className="listing-card-meta"><span><MapPin size={15} />{project.location}</span><span className="stage-pill">{stageLabel(project.stage)}</span></div>
      <h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3>
      <p className="listing-category">{project.category}</p>
      <p className="listing-description">{project.description}</p>
      <ProjectTrustBadges project={project} />
      <div className="listing-facts">
        <div><small>Plot dimensions</small><strong>{project.plot_sizes.length ? project.plot_sizes.join(', ') : 'Ask for current details'}</strong></div>
        <div><small>Pricing</small><strong>{project.price || 'Enquire for price'}</strong></div>
      </div>
      <div className="listing-actions"><Link className="button primary" to={`/projects/${project.slug}`}>View details <ArrowRight size={16} /></Link><WhatsAppLink project={project} message="I would like details about this project" /></div>
    </div>
  </article>
}

export function HomePage() {
  const project = publishedProjects[0]
  return <>
    <section className="realty-hero">
      <div className="realty-hero-image"><PropertyImage src={project.cover_image} alt="Plotted development photograph from the existing Keshav Projects website gallery" aspectRatio="16 / 8" loading="eager" attribution="Project photograph · existing Keshav Projects gallery" /></div>
      <div className="realty-hero-content"><span className="eyebrow">KESHAV PROJECTS · HYDERABAD</span><h1>Find the right place for your future.</h1><p>Explore open plots and real-estate projects with clear information and personal guidance.</p><div className="hero-actions"><Link className="button primary" to="/projects">Explore projects <ArrowRight size={17} /></Link><WhatsAppLink message="Hello, I would like to explore Keshav Projects" /></div><div className="hero-note"><ShieldCheck size={17} />No unverified approvals, pricing or availability claims.</div></div>
      <Link className="hero-scroll" to="/projects" aria-label="Explore projects"><ArrowDownRight size={18} /></Link>
    </section>

    <section className="trust-ribbon" aria-label="Our service commitments"><div><ShieldCheck /><span>Transparent communication</span></div><i /><div><Compass /><span>Personal project guidance</span></div><i /><div><MapPin /><span>Hyderabad project enquiries</span></div><i /><div><Building2 /><span>Own and brokerage enquiries</span></div></section>

    <section className="content-section home-portfolio"><div className="section-heading"><div><span className="eyebrow">EXPLORE KESHAV PROJECTS</span><h2>Featured project</h2></div><Link className="text-link" to="/projects">Browse projects <ArrowRight size={17} /></Link></div><div className="portfolio-layout"><ProjectCard project={project} /><aside className="services-panel"><span className="eyebrow">HOW WE CAN HELP</span><h3>One place to start your property search.</h3><ul><li><Building2 />Own project enquiries</li><li><HandshakeIcon />Brokerage services</li><li><MapPin />Open-plot enquiries</li><li><MessageCircle />Site-visit assistance</li></ul><Link className="button primary" to="/contact">Talk with our team <ArrowRight size={16} /></Link></aside></div></section>

    <section className="content-section project-locations"><div className="section-heading"><div><span className="eyebrow">PROJECT LOCATIONS</span><h2>Explore Our Project Locations</h2><p>Browse locations recorded for published Keshav Projects listings.</p></div><Link className="text-link" to="/projects">View all projects <ArrowRight size={17} /></Link></div><div className="project-location-grid">{publishedProjects.map(item => <article className="project-location-card" key={item.id}><Link to={`/projects/${item.slug}`} aria-label={`View ${item.name}`}><PropertyImage src={item.cover_image} alt={`${item.name} photo from the published Keshav Projects gallery`} aspectRatio="16 / 9" loading="lazy" badge="Published project photo" /></Link><div><span className="eyebrow">{item.category}</span><h3><Link to={`/projects/${item.slug}`}>{item.name}</Link></h3><p><MapPin size={16} />{item.location}</p><div className="project-location-actions"><Link className="button secondary" to={`/projects/${item.slug}`}>View project</Link><WhatsAppLink project={item} message="Hello, please share current information about" /></div></div></article>)}</div></section>

    <section className="why-section"><PropertyImage className="why-image" src={project.images[1] ?? project.cover_image} alt="Road and plot landscape in a photograph published in the Keshav Projects project gallery" aspectRatio="16 / 7" loading="lazy" attribution={projectPhotoAttribution} /><div className="why-copy"><span className="eyebrow light">A CLEARER PROPERTY JOURNEY</span><h2>Why Choose Keshav Projects?</h2><ul><li><CheckCircle2 />Project information shown with available details</li><li><CheckCircle2 />Questions can be confirmed directly with the team</li><li><CheckCircle2 />Call, WhatsApp and site-visit enquiries</li></ul><Link className="button gold-button" to="/about">About Keshav Projects <ArrowRight size={16} /></Link></div></section>

    <section className="content-section gallery-teaser"><div className="section-heading"><div><span className="eyebrow">PROJECT GALLERY</span><h2>See the project as presented.</h2></div><Link className="text-link" to="/gallery">View all photographs <ArrowRight size={17} /></Link></div><div className="gallery-strip">{project.images.slice(0, 4).map((src, index) => <Link to="/gallery" key={src} className="gallery-strip-item"><PropertyImage src={src} alt={`${project.name} published project gallery photograph ${index + 1}`} aspectRatio="4 / 3" loading="lazy" /><span>{projectPhotoAttribution}</span></Link>)}</div></section>

    <section className="contact-banner"><div><span className="eyebrow light">LET’S FIND THE RIGHT PROPERTY FOR YOU</span><h2>Have a question? Let’s talk.</h2><p>Get in touch to ask about project information or arrange a site visit.</p></div><div className="contact-banner-actions"><Link className="button white-button" to="/contact">Contact the team</Link><a className="button banner-call" href={phoneHref()}><Phone size={17} />{businessConfig.phone}</a></div></section>
  </>
}

function HandshakeIcon() { return <span className="service-handshake" aria-hidden="true">↗</span> }

export function ProjectsPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('ALL')
  const [stage, setStage] = useState('ALL')
  const [location, setLocation] = useState('ALL')
  const locations = useMemo(() => [...new Set(publishedProjects.map(project => project.location))], [])
  const filtered = publishedProjects.filter(project =>
    (!query || `${project.name} ${project.location} ${project.category}`.toLowerCase().includes(query.toLowerCase())) &&
    (source === 'ALL' || project.sourceType === source) &&
    (stage === 'ALL' || project.stage === stage) &&
    (location === 'ALL' || project.location === location),
  )
  return <>
    <section className="discovery-hero"><PropertyImage src={publishedProjects[0].cover_image} alt="Project plot layout photograph" aspectRatio="16 / 5" loading="eager" /><div className="discovery-hero-copy"><span className="eyebrow light">KESHAV PROJECTS PORTFOLIO</span><h1>Explore projects with clarity.</h1><p>Review published project information, then contact the team to confirm current details.</p></div></section>
    <section className="content-section discovery-content"><div className="discovery-heading"><div><span className="eyebrow">PROJECT DIRECTORY</span><h2>Projects and developments</h2><p>Showing {filtered.length} published listing{filtered.length === 1 ? '' : 's'}.</p></div></div>
      <div className="listing-filters"><label className="filter-search"><span>Search projects</span><div><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, area or project type" aria-label={t('search')} /></div></label><label><span>Ownership</span><select value={source} onChange={event => setSource(event.target.value)}><option value="ALL">All classifications</option><option value="OWN">Own projects</option><option value="BROKERAGE">Brokerage</option><option value="UNCLASSIFIED">To be confirmed</option></select></label><label><span>Project stage</span><select value={stage} onChange={event => setStage(event.target.value)}><option value="ALL">All stages</option><option value="UPCOMING">Upcoming</option><option value="ONGOING">Ongoing</option><option value="COMPLETED">Completed</option><option value="UNCONFIRMED">To be confirmed</option></select></label><label><span>Location</span><select value={location} onChange={event => setLocation(event.target.value)}><option value="ALL">All locations</option>{locations.map(item => <option key={item}>{item}</option>)}</select></label></div>
      {filtered.length ? <div className="discovery-grid">{filtered.map(project => <ProjectCard key={project.id} project={project} />)}</div> : <div className="empty-results"><Search /><h3>No projects match these filters.</h3><p>Reset the filters or contact us for current project information.</p><button className="button secondary" onClick={() => { setQuery(''); setSource('ALL'); setStage('ALL'); setLocation('ALL') }}>Clear filters</button></div>}
      <p className="source-note"><ShieldCheck size={16} />Ownership category, project stage, plot sizes, pricing, approvals and availability appear only when confirmed by the business.</p>
    </section>
  </>
}

export function PropertiesPage() {
  const [query, setQuery] = useState('')
  return <><section className="discovery-hero property-hero"><PropertyImage src={publishedProjects[0].images[2] ?? publishedProjects[0].cover_image} alt="Aerial layout from the current Keshav Projects website gallery" aspectRatio="16 / 5" loading="eager" /><div className="discovery-hero-copy"><span className="eyebrow light">PLOTS & PROPERTY</span><h1>Find a property that fits your plans.</h1><p>Individual property listings will appear here when the owner provides current, verified details.</p></div></section><section className="content-section discovery-content"><div className="listing-filters property-filters"><label className="filter-search"><span>Search properties</span><div><Search size={17} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Location or property type" aria-label="Search properties" /></div></label><label><span>Type</span><select disabled><option>All property types</option></select></label><label><span>Area</span><select disabled><option>Any area</option></select></label></div><div className="empty-results property-empty"><Building2 /><span className="eyebrow">NO INDIVIDUAL LISTINGS PUBLISHED</span><h2>{query ? 'No matching property listings' : 'New property listings will appear here.'}</h2><p>We are preparing verified owner and brokerage property details for this page. In the meantime, explore the published project or contact the team.</p><div className="empty-actions"><Link className="button primary" to="/projects">Explore projects <ArrowRight size={17} /></Link><WhatsAppLink message="Hello, I would like to ask about property listings" /></div></div></section></>
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = publishedProjects.find(item => item.slug === slug)
  const [copied, setCopied] = useState(false)
  useProjectMetadata(project)
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2200) }
    catch { setCopied(false) }
  }
  if (!project) return <section className="content-section not-found-project"><span className="eyebrow">PROJECT NOT FOUND</span><h1>This project is unavailable.</h1><p>It may have moved or is not currently published.</p><Link className="button primary" to="/projects">Browse projects</Link></section>
  return <>
    <section className="project-detail-hero"><PropertyImage src={project.cover_image} alt={`${project.name}, published project photograph`} aspectRatio="16 / 7" loading="eager" attribution={projectPhotoAttribution} /><div className="project-detail-title"><div className="detail-breadcrumb"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/projects">Projects</Link><ChevronRight size={14} /><span>{project.name}</span></div><span className="published-tag">Keshav Projects listing</span><h1>{project.name}</h1><p><MapPin size={18} />{project.location}</p></div></section>
    <section className="content-section project-detail-content">
      <article className="project-description">
        <span className="eyebrow">PROJECT OVERVIEW</span>
        <h2>Explore {project.name}</h2>
        <p>{project.description}</p>
        <ProjectTrustBadges project={project} />
        {project.plot_sizes.length > 0 && <><h2>Plot information</h2><p>{project.plot_sizes.join(', ')}</p></>}
        {project.amenities.length > 0 && <><h2>Project amenities</h2><ul>{project.amenities.map(item => <li key={item}>{item}</li>)}</ul></>}
        {project.landmarks.length > 0 && <><h2>Nearby landmarks</h2><ul>{project.landmarks.map(item => <li key={item}>{item}</li>)}</ul></>}
        {project.connectivity.length > 0 && <><h2>Connectivity</h2><ul>{project.connectivity.map(item => <li key={item}>{item}</li>)}</ul></>}
        {project.faqs.length > 0 && <><h2>Frequently asked questions</h2>{project.faqs.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</>}
        <div className="verification-panel"><ShieldCheck /><div><strong>Confirm the details directly</strong><p>Current plot dimensions, prices, legal documents, approvals and availability have not been independently confirmed here.</p></div></div>
        <h2>Project photographs</h2>
        <p className="image-source-note">Photographs below are from the existing Keshav Projects website gallery; their captions do not imply legal status, plot availability or specific infrastructure.</p>
        <div className="project-photo-grid">{project.images.slice(0, 4).map((src, index) => <PropertyImage key={src} src={src} alt={`${project.name} published gallery photograph ${index + 1}`} aspectRatio="4 / 3" attribution={`Published website gallery · image ${index + 1}`} />)}</div>
      </article>
      <aside className="project-contact-card">
        <span className="eyebrow">ASK ABOUT THIS PROJECT</span>
        <h2>Want current details?</h2>
        <p>Speak with the team about plot sizes, pricing and arranging a site visit.</p>
        <a className="button primary" href={phoneHref()}><Phone size={17} />Call {businessConfig.phone}</a>
        <WhatsAppLink project={project} message="Hello, please share current details for" />
        <button className="button secondary" onClick={copy}><Share2 size={17} />{copied ? 'Link copied' : 'Copy project link'}</button>
        <p className="contact-card-small"><Clock3 size={15} />Confirm the latest details with the team.</p>
      </aside>
    </section>
  </>
}

export function EnquiryPage() {
  return <><section className="contact-hero"><PropertyImage src={publishedProjects[0].images[3] ?? publishedProjects[0].cover_image} alt="A road through the plotted development shown in the existing project gallery" aspectRatio="16 / 5" loading="eager" /><div className="contact-hero-copy"><span className="eyebrow light">KESHAV PROJECTS · HYDERABAD</span><h1>Let’s find the right property for you.</h1><p>Tell us what you are looking for. We can help with project information and site-visit requests.</p><div className="contact-hero-actions"><a className="button white-button" href={phoneHref()}><Phone size={17} />Call {businessConfig.phone}</a><WhatsAppLink message="Hello, I would like help finding a property" /></div></div></section><section className="content-section contact-page-layout"><div className="contact-intro"><span className="eyebrow">GET IN TOUCH</span><h2>How can we help?</h2><p>Share a few details and we’ll help direct your enquiry. The form only confirms submission when a configured backend accepts it.</p><div className="contact-method"><span className="contact-method-icon"><Phone /></span><div><small>Call our team</small><a href={phoneHref()}>{businessConfig.phone}</a></div></div><div className="contact-method"><span className="contact-method-icon"><MessageCircle /></span><div><small>WhatsApp us</small><a href={whatsappHref('Hello, I would like to ask about Keshav Projects')} target="_blank" rel="noreferrer">Start a WhatsApp conversation</a></div></div><div className="contact-method"><span className="contact-method-icon"><MapPin /></span><div><small>Service area</small><span>{businessConfig.location}</span></div></div></div><EnquiryForm /></section></>
}

function EnquiryForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'not-configured' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', phone: '', email: '', project: '', type: 'GENERAL', message: '', date: '', consent: false })
  const [errorMessage, setErrorMessage] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.consent) return
    if (!supabase) { setStatus('not-configured'); return }
    setStatus('submitting')
    setErrorMessage('')
    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() || null,
      project_id: null, enquiry_type: form.type, message: form.message.trim() || null,
      preferred_date: form.date || null, consent: form.consent,
    })
    if (error) { setStatus('error'); setErrorMessage('The enquiry could not be sent. Please call or WhatsApp the team instead.'); return }
    setStatus('success')
  }

  if (status === 'success') return <div className="enquiry-form form-feedback" role="status"><CheckCircle2 /><span className="eyebrow">ENQUIRY SENT</span><h2>Thank you for getting in touch.</h2><p>Your enquiry was accepted. Contact the team directly if your request is time-sensitive.</p><a className="button primary" href={phoneHref()}><Phone size={17} />Call {businessConfig.phone}</a></div>

  return <form className="enquiry-form contact-form" onSubmit={submit}>
    <div className="form-heading"><h2>Send an enquiry</h2><p>Fields marked with * are required.</p></div>
    <label>Full name *<input required autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
    <div className="form-two-columns"><label>Mobile number *<input required inputMode="tel" autoComplete="tel" pattern="[0-9 +()-]{10,}" value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} /></label><label>Email (optional)<input type="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} /></label></div>
    <div className="form-two-columns"><label>Enquiry type<select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })}><option value="GENERAL">General enquiry</option><option value="SITE_VISIT">Site visit</option><option value="PRICE">Pricing</option><option value="BROCHURE">Project documents</option></select></label><label>Preferred site visit date (optional)<input type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label></div>
    <label>What would you like to know?<textarea value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} placeholder="Tell us what kind of project or property you are looking for." /></label>
    <label className="consent-row"><input type="checkbox" required checked={form.consent} onChange={event => setForm({ ...form, consent: event.target.checked })} /><span>I agree to be contacted about this enquiry.</span></label>
    {status === 'not-configured' && <div className="form-notice" role="status"><strong>Online enquiry is not configured yet.</strong><span>Your details were not sent. Please use the call or WhatsApp options.</span></div>}
    {status === 'error' && <div className="form-error" role="alert">{errorMessage}</div>}
    <button className="button primary full" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending enquiry…' : 'Send enquiry'}<ArrowRight size={17} /></button>
    <p className="form-privacy">Your contact details are used only to respond to this enquiry.</p>
  </form>
}

export function SimplePage({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="simple-page"><div className="simple-page-heading"><span className="eyebrow">KESHAV PROJECTS</span><h1>{title}</h1></div><div className="simple-content">{children || <p>Content and official details will be added after owner verification.</p>}</div></div>
}

export function GalleryPage() {
  const [active, setActive] = useState<{ src: string; title: string } | null>(null)
  const [filter, setFilter] = useState('ALL')
  useEffect(() => {
    if (!active) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [active])
  const project = publishedProjects[0]
  const photos = project.images.map((src, index) => ({ src, index }))
  const shown = filter === 'ALL' || filter === project.slug ? photos : []
  return <>
    <section className="gallery-page-hero"><div><span className="eyebrow light">PROJECT GALLERY</span><h1>A closer look at the project.</h1><p>These images are from the gallery currently published on the Keshav Projects website.</p></div><PropertyImage src={project.cover_image} alt={`${project.name} from the Keshav Projects website gallery`} aspectRatio="16 / 7" loading="eager" /></section>
    <section className="content-section gallery-page-content"><div className="gallery-page-heading"><div><span className="eyebrow">PUBLISHED PROJECT PHOTOS</span><h2>{project.name}</h2><p><MapPin size={16} />{project.location}</p></div><label className="gallery-filter"><span>Gallery view</span><select value={filter} onChange={event => setFilter(event.target.value)}><option value="ALL">All project photographs</option><option value="bharath-future-city">Bharath Future City</option></select></label></div><p className="image-source-note">Photos are reused from the existing public website gallery. They are not evidence of approval status, current availability or a specific plot’s condition.</p><div className="premium-gallery-grid">{shown.map(({ src, index }) => <button className="premium-gallery-item" type="button" key={src} onClick={() => setActive({ src, title: `${project.name} · Published gallery photo ${index + 1}` })}><PropertyImage src={src} alt={`${project.name} published gallery photograph ${index + 1}`} aspectRatio={index === 0 ? '4 / 3' : '3 / 2'} loading="lazy" /><span>{project.name} · Photo {index + 1}</span></button>)}</div><div className="gallery-bottom-actions"><Link className="button primary" to={`/projects/${project.slug}`}>Explore project <ArrowRight size={16} /></Link><WhatsAppLink project={project} message="Please share current information about" /></div></section>
    {active && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project photo preview" onClick={() => setActive(null)}><button className="lightbox-close" type="button" aria-label="Close image preview" onClick={() => setActive(null)}>×</button><figure onClick={event => event.stopPropagation()}><PropertyImage src={active.src} alt={active.title} aspectRatio="16 / 9" loading="eager" /><figcaption>{active.title}</figcaption></figure></div>}
  </>
}

export function AboutPage() {
  const project = publishedProjects[0]
  return <>
    <section className="about-hero"><PropertyImage src={project.images[4] ?? project.cover_image} alt="Keshav Projects published development photograph" aspectRatio="16 / 6" loading="eager" attribution={projectPhotoAttribution} /><div className="about-hero-content"><span className="eyebrow light">ABOUT KESHAV PROJECTS</span><h1>Local property guidance, with the details in view.</h1><p>We help people explore open plots and real-estate projects in Hyderabad.</p><Link className="button white-button" to="/contact">Talk to our team <ArrowRight size={16} /></Link></div></section>
    <section className="content-section about-intro-grid"><div><span className="eyebrow">WHO WE ARE</span><h2>A practical place to begin your property search.</h2></div><div><p>Keshav Projects presents its own project opportunities and can assist with brokerage enquiries for third-party properties. The relationship for each listing should be clearly identified and confirmed before publication.</p><p>We share available project information, help customers raise questions and support requests to visit a site. Specific pricing, availability, approvals and legal information should be confirmed directly before a decision.</p></div></section>
    <section className="content-section process-section"><div className="section-heading"><div><span className="eyebrow">OUR APPROACH</span><h2>Clear steps, helpful conversations.</h2></div></div><div className="process-steps"><article><span>01</span><h3>Understand your requirements</h3><p>Tell us about the kind of property, location and timing you have in mind.</p></article><article><span>02</span><h3>Review available information</h3><p>Discuss the listing source and the facts that are available for confirmation.</p></article><article><span>03</span><h3>Plan the next step</h3><p>Ask follow-up questions or request a suitable project visit.</p></article></div></section>
    <section className="content-section transparency-band"><ShieldCheck /><div><h2>Transparency before promotion.</h2><p>Unverified legal, approval, location, pricing and availability claims are not treated as confirmed facts.</p></div></section>
    <section className="contact-banner"><div><span className="eyebrow light">WE’RE HERE TO HELP</span><h2>Let’s find the right property for you.</h2><p>Talk directly with Keshav Projects about your enquiry.</p></div><div className="contact-banner-actions"><a className="button white-button" href={phoneHref()}><Phone size={17} />{businessConfig.phone}</a><WhatsAppLink message="Hello, I would like to know more about Keshav Projects" /></div></section>
  </>
}
