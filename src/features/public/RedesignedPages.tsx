import { useEffect, useMemo, useState, useSyncExternalStore, type FormEvent, type ReactNode } from 'react'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowDownRight, ArrowRight, Building2, CheckCircle2, ClipboardCheck, Clock3, Compass, MapPin, MessageCircle, Phone, Search, Share2, ShieldCheck } from 'lucide-react'
import { PropertyImage } from '../../components/PropertyImage'
import { ProjectTrustBadges } from '../../components/ProjectTrustBadges'
import { Breadcrumbs } from '../../components/Breadcrumbs'
import { businessConfig, phoneHref, whatsappHref } from '../../config/business'
import { getBreadcrumbsForPath, getProjectPageFaqs } from '../../config/seo'
import { publishedProjects, projectPhotoAttribution } from '../../data/publishedProjects'
import type { Project, ProjectSource, ProjectStage } from '../../types'
import { supabase } from '../../services/supabase/client'

function WhatsAppLink({ project, message = 'Hello, I would like to know more about Keshav Projects' }: { project?: Project; message?: string }) {
  const body = project ? `${message} — ${project.name}, ${project.location}` : message
  return <a className="button whatsapp" href={whatsappHref(body)} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" />WhatsApp</a>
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

function ProjectCard({ project }: { project: Project }) {
  return <article className="listing-card">
    <Link className="listing-card-image" to={`/projects/${project.slug}`} aria-label={`View ${project.name}`}>
      <PropertyImage
        src={project.cover_image}
        alt={`${project.name} open plots at ${project.location}`}
        aspectRatio="1.55 / 1"
        loading="lazy"
        badge="Published project photo"
      />
      <span className="listing-type-pill">{sourceLabel(project.sourceType)}</span>
    </Link>
    <div className="listing-card-content">
      <div className="listing-card-meta"><span><MapPin size={15} aria-hidden="true" />{project.location}</span><span className="stage-pill">{stageLabel(project.stage)}</span></div>
      <h3><Link to={`/projects/${project.slug}`}>{project.name}</Link></h3>
      <p className="listing-category">{project.category}</p>
      <p className="listing-description">{project.description}</p>
      <ProjectTrustBadges project={project} />
      <div className="listing-facts">
        <div><small>Plot dimensions</small><strong>{project.plot_sizes.length ? project.plot_sizes.join(', ') : 'Ask for current details'}</strong></div>
        <div><small>Pricing</small><strong>{project.price || 'Enquire for price'}</strong></div>
      </div>
      <div className="listing-actions">
        <Link className="button primary" to={`/projects/${project.slug}`}>View details <ArrowRight size={16} aria-hidden="true" /></Link>
        <WhatsAppLink project={project} message="I would like details about this project" />
      </div>
    </div>
  </article>
}

export function HomePage() {
  const project = publishedProjects[0]
  return <>
    <section className="realty-hero">
      <div className="realty-hero-image">
        <PropertyImage
          src={project.cover_image}
          alt={`${project.name} plotted development in ${project.location}`}
          aspectRatio="16 / 8"
          loading="eager"
          attribution="Project photograph · existing Keshav Projects gallery"
        />
      </div>
      <div className="realty-hero-content">
        <span className="eyebrow">KESHAV PROJECTS · HYDERABAD, TELANGANA</span>
        <h1>Keshav Projects — Open Plots in Hyderabad</h1>
        <p>Explore the published {project.name} project at {project.location}, with transparent communication and direct site-visit enquiries.</p>
        <div className="hero-actions">
          <Link className="button primary" to={`/projects/${project.slug}`}>View {project.name} <ArrowRight size={17} aria-hidden="true" /></Link>
          <WhatsAppLink project={project} message="Hello, I would like to explore Keshav Projects" />
        </div>
        <div className="hero-note"><ShieldCheck size={17} aria-hidden="true" />No unverified approvals, pricing or availability claims.</div>
      </div>
      <Link className="hero-scroll" to="/projects" aria-label="Explore projects"><ArrowDownRight size={18} aria-hidden="true" /></Link>
    </section>

    <section className="trust-ribbon" aria-label="Our service commitments">
      <div><ShieldCheck aria-hidden="true" /><span>Transparent communication</span></div><i />
      <div><Compass aria-hidden="true" /><span>Personal project guidance</span></div><i />
      <div><MapPin aria-hidden="true" /><span>Kadthal – Maisigandi enquiries</span></div><i />
      <div><Building2 aria-hidden="true" /><span>Own and brokerage enquiries</span></div>
    </section>

    <section className="content-section home-portfolio">
      <div className="section-heading">
        <div>
          <span className="eyebrow">EXPLORE KESHAV PROJECTS</span>
          <h2>Featured project: {project.name}</h2>
        </div>
        <Link className="text-link" to="/projects">Browse projects <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="portfolio-layout">
        <ProjectCard project={project} />
        <aside className="services-panel">
          <span className="eyebrow">HOW WE CAN HELP</span>
          <h3>Start your Hyderabad plot enquiry directly.</h3>
          <ul>
            <li><Building2 aria-hidden="true" />Published project details &amp; gallery</li>
            <li><HandshakeIcon />Open-plot enquiries around Kadthal</li>
            <li><MapPin aria-hidden="true" />Directions &amp; site-visit scheduling</li>
            <li><MessageCircle aria-hidden="true" />Direct call and WhatsApp support</li>
          </ul>
          <Link className="button primary" to={`/contact?project=${project.slug}`}>Talk with our team <ArrowRight size={16} aria-hidden="true" /></Link>
        </aside>
      </div>
    </section>

    <section className="content-section home-seo-overview" aria-labelledby="home-overview-heading">
      <div>
        <span className="eyebrow">ABOUT KESHAV PROJECTS</span>
        <h2 id="home-overview-heading">Straightforward plot enquiries in Hyderabad, Kadthal &amp; Maisigandi.</h2>
        <p>Keshav Projects is a Hyderabad real-estate business presenting open-plot enquiries, including the currently published <Link className="inline-text-link" to={`/projects/${project.slug}`}>{project.name}</Link> listing at {project.location}. Our website focuses on clear communication and encourages every buyer to verify plot sizes, pricing, availability and legal documents directly before deciding.</p>
        <p className="independence-note">Keshav Projects operates independently and does not claim official affiliation with any government Future City initiative.</p>
      </div>
      <div className="home-overview-cards">
        <article>
          <h3>Current published project</h3>
          <p>{project.name} — {project.category} listed at {project.location}.</p>
          <Link className="text-link" to={`/projects/${project.slug}`}>Project overview <ArrowRight size={16} aria-hidden="true" /></Link>
        </article>
        <article>
          <h3>Direct contact &amp; visits</h3>
          <p>Reach our team on <a className="inline-text-link" href={phoneHref()}>{businessConfig.phone}</a> or WhatsApp to request current project information or plan a visit.</p>
          <Link className="text-link" to="/contact">Contact details <ArrowRight size={16} aria-hidden="true" /></Link>
        </article>
      </div>
    </section>

    <section className="content-section project-locations">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PROJECT LOCATIONS</span>
          <h2>Explore Our Project Locations</h2>
          <p>Browse locations recorded for published Keshav Projects listings.</p>
        </div>
        <Link className="text-link" to="/projects">View all projects <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="project-location-grid">
        {publishedProjects.map(item => (
          <article className="project-location-card" key={item.id}>
            <Link to={`/projects/${item.slug}`} aria-label={`View ${item.name}`}>
              <PropertyImage
                src={item.cover_image}
                alt={`${item.name} open-plot location in ${item.location}`}
                aspectRatio="16 / 9"
                loading="lazy"
                badge="Published project photo"
              />
            </Link>
            <div>
              <span className="eyebrow">{item.category}</span>
              <h3><Link to={`/projects/${item.slug}`}>{item.name}</Link></h3>
              <p><MapPin size={16} aria-hidden="true" />{item.location}</p>
              <div className="project-location-actions">
                <Link className="button secondary" to={`/projects/${item.slug}`}>View project</Link>
                <WhatsAppLink project={item} message="Hello, please share current information about" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="why-section">
      <PropertyImage
        className="why-image"
        src={project.images[1] ?? project.cover_image}
        alt={`Road and plotted layout view at ${project.name}, ${project.location}`}
        aspectRatio="16 / 7"
        loading="lazy"
        attribution={projectPhotoAttribution}
      />
      <div className="why-copy">
        <span className="eyebrow light">A CLEARER PROPERTY JOURNEY</span>
        <h2>Why Choose Keshav Projects?</h2>
        <ul>
          <li><CheckCircle2 aria-hidden="true" />Project information shown only with available details</li>
          <li><CheckCircle2 aria-hidden="true" />Questions confirmed directly with the team</li>
          <li><CheckCircle2 aria-hidden="true" />Call, WhatsApp and site-visit enquiries</li>
        </ul>
        <Link className="button gold-button" to="/about">About Keshav Projects <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className="content-section gallery-teaser">
      <div className="section-heading">
        <div>
          <span className="eyebrow">PROJECT GALLERY</span>
          <h2>See {project.name} photographs.</h2>
        </div>
        <Link className="text-link" to="/gallery">View all photographs <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="gallery-strip">
        {project.images.slice(0, 4).map((src, index) => (
          <Link to="/gallery" key={src} className="gallery-strip-item">
            <PropertyImage
              src={src}
              alt={`${project.name} site gallery photo ${index + 1} at ${project.location}`}
              aspectRatio="4 / 3"
              loading="lazy"
            />
            <span>{project.name} · Photo {index + 1}</span>
          </Link>
        ))}
      </div>
    </section>

    <section className="contact-banner">
      <div>
        <span className="eyebrow light">LET’S FIND THE RIGHT PROPERTY FOR YOU</span>
        <h2>Have a question? Let’s talk.</h2>
        <p>Get in touch with Keshav Projects to ask about {project.name} or arrange a site visit.</p>
      </div>
      <div className="contact-banner-actions">
        <Link className="button white-button" to="/contact">Contact the team</Link>
        <a className="button banner-call" href={phoneHref()}><Phone size={17} aria-hidden="true" />{businessConfig.phone}</a>
      </div>
    </section>
  </>
}

function HandshakeIcon() { return <span className="service-handshake" aria-hidden="true">↗</span> }

export function ProjectsPage() {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [source, setSource] = useState('ALL')
  const [stage, setStage] = useState('ALL')
  const [location, setLocation] = useState('ALL')
  const breadcrumbs = getBreadcrumbsForPath('/projects') ?? []
  const locations = useMemo(() => [...new Set(publishedProjects.map(project => project.location))], [])
  const filtered = publishedProjects.filter(project =>
    (!query || `${project.name} ${project.location} ${project.category}`.toLowerCase().includes(query.toLowerCase())) &&
    (source === 'ALL' || project.sourceType === source) &&
    (stage === 'ALL' || project.stage === stage) &&
    (location === 'ALL' || project.location === location),
  )
  return <>
    <section className="discovery-hero">
      <PropertyImage
        src={publishedProjects[0].cover_image}
        alt={`Overview of ${publishedProjects[0].name} open plots at ${publishedProjects[0].location}`}
        aspectRatio="16 / 5"
        loading="eager"
      />
      <div className="discovery-hero-copy">
        <Breadcrumbs items={breadcrumbs} light />
        <span className="eyebrow light">KESHAV PROJECTS PORTFOLIO</span>
        <h1>Open Plot Projects in Hyderabad</h1>
        <p>Review published Keshav Projects listings around Kadthal and Maisigandi, then contact the team to confirm current details.</p>
      </div>
    </section>
    <section className="content-section discovery-content">
      <div className="discovery-heading">
        <div>
          <span className="eyebrow">PROJECT DIRECTORY</span>
          <h2>Projects and developments</h2>
          <p>Showing {filtered.length} published listing{filtered.length === 1 ? '' : 's'}.</p>
        </div>
      </div>
      <div className="listing-filters">
        <label className="filter-search"><span>Search projects</span><div><Search size={17} aria-hidden="true" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Name, area or project type" aria-label={t('search')} /></div></label>
        <label><span>Ownership</span><select value={source} onChange={event => setSource(event.target.value)}><option value="ALL">All classifications</option><option value="OWN">Own projects</option><option value="BROKERAGE">Brokerage</option><option value="UNCLASSIFIED">To be confirmed</option></select></label>
        <label><span>Project stage</span><select value={stage} onChange={event => setStage(event.target.value)}><option value="ALL">All stages</option><option value="UPCOMING">Upcoming</option><option value="ONGOING">Ongoing</option><option value="COMPLETED">Completed</option><option value="UNCONFIRMED">To be confirmed</option></select></label>
        <label><span>Location</span><select value={location} onChange={event => setLocation(event.target.value)}><option value="ALL">All locations</option>{locations.map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      {filtered.length ? (
        <div className="discovery-grid">{filtered.map(project => <ProjectCard key={project.id} project={project} />)}</div>
      ) : (
        <div className="empty-results">
          <Search aria-hidden="true" />
          <h3>No projects match these filters.</h3>
          <p>Reset the filters or contact us for current project information.</p>
          <button className="button secondary" type="button" onClick={() => { setQuery(''); setSource('ALL'); setStage('ALL'); setLocation('ALL') }}>Clear filters</button>
        </div>
      )}
      <p className="source-note"><ShieldCheck size={16} aria-hidden="true" />Ownership category, project stage, plot sizes, pricing, approvals and availability appear only when confirmed by the business.</p>
    </section>
  </>
}

export function PropertiesPage() {
  const [query, setQuery] = useState('')
  const breadcrumbs = getBreadcrumbsForPath('/properties') ?? []
  const featured = publishedProjects[0]
  return <>
    <section className="discovery-hero property-hero">
      <PropertyImage
        src={featured.images[2] ?? featured.cover_image}
        alt={`Aerial layout photograph from ${featured.name} gallery`}
        aspectRatio="16 / 5"
        loading="eager"
      />
      <div className="discovery-hero-copy">
        <Breadcrumbs items={breadcrumbs} light />
        <span className="eyebrow light">PLOTS &amp; PROPERTY</span>
        <h1>Find a property that fits your plans.</h1>
        <p>Individual property listings will appear here once the owner provides current, verified details.</p>
      </div>
    </section>
    <section className="content-section discovery-content">
      <div className="listing-filters property-filters">
        <label className="filter-search"><span>Search properties</span><div><Search size={17} aria-hidden="true" /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Location or property type" aria-label="Search properties" /></div></label>
        <label><span>Type</span><select disabled><option>All property types</option></select></label>
        <label><span>Area</span><select disabled><option>Any area</option></select></label>
      </div>
      <div className="empty-results property-empty">
        <Building2 aria-hidden="true" />
        <span className="eyebrow">NO INDIVIDUAL LISTINGS PUBLISHED</span>
        <h2>{query ? 'No matching property listings' : 'New property listings will appear here.'}</h2>
        <p>We are preparing verified owner and brokerage property details for this page. In the meantime, explore {featured.name} at {featured.location} or contact our team.</p>
        <div className="empty-actions">
          <Link className="button primary" to={`/projects/${featured.slug}`}>Explore {featured.name} <ArrowRight size={17} aria-hidden="true" /></Link>
          <WhatsAppLink message="Hello, I would like to ask about property listings" />
        </div>
      </div>
    </section>
  </>
}

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = publishedProjects.find(item => item.slug === slug)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); window.setTimeout(() => setCopied(false), 2200) }
    catch { setCopied(false) }
  }
  if (!project) {
    return (
      <section className="content-section not-found-project">
        <span className="eyebrow">PROJECT NOT FOUND</span>
        <h1>This project is unavailable.</h1>
        <p>It may have moved or is not currently published.</p>
        <Link className="button primary" to="/projects">Browse projects</Link>
      </section>
    )
  }

  const breadcrumbs = getBreadcrumbsForPath(`/projects/${project.slug}`) ?? []
  const faqs = getProjectPageFaqs(project)

  return <>
    <section className="project-detail-hero">
      <PropertyImage
        src={project.cover_image}
        alt={`${project.name} open plots at ${project.location}`}
        aspectRatio="16 / 7"
        loading="eager"
        attribution={projectPhotoAttribution}
      />
      <div className="project-detail-title">
        <Breadcrumbs items={breadcrumbs} light />
        <span className="published-tag">Keshav Projects listing</span>
        <h1>{project.name}</h1>
        <p><MapPin size={18} aria-hidden="true" />{project.location}</p>
      </div>
    </section>

    <section className="content-section project-detail-content">
      <article className="project-description">
        <span className="eyebrow">PROJECT OVERVIEW</span>
        <h2>{project.name} — {project.category} in {project.location}</h2>
        <p>{project.description}</p>
        <ProjectTrustBadges project={project} />

        <div className="project-info-card">
          <h3><MapPin size={18} aria-hidden="true" />Location &amp; surrounding area</h3>
          <p>{project.name} is listed at <strong>{project.location}, Telangana</strong>. Exact site directions, nearby landmark distances and road-access details should be confirmed directly with the Keshav Projects team before travelling for a visit.</p>
          <p className="project-location-note">Keshav Projects does not claim official affiliation with any government Future City initiative, and unverified connectivity or distance claims are intentionally omitted.</p>
        </div>

        {project.plot_sizes.length > 0 && <><h2>Plot information</h2><p>{project.plot_sizes.join(', ')}</p></>}
        {project.amenities.length > 0 && <><h2>Project amenities</h2><ul>{project.amenities.map(item => <li key={item}>{item}</li>)}</ul></>}
        {project.landmarks.length > 0 && <><h2>Nearby landmarks</h2><ul>{project.landmarks.map(item => <li key={item}>{item}</li>)}</ul></>}
        {project.connectivity.length > 0 && <><h2>Connectivity</h2><ul>{project.connectivity.map(item => <li key={item}>{item}</li>)}</ul></>}

        <div className="verification-panel">
          <ShieldCheck aria-hidden="true" />
          <div>
            <strong>Confirm the details directly</strong>
            <p>Current plot dimensions, prices, legal documents, approvals and availability have not been independently confirmed on this page. Contact our team to review current records.</p>
          </div>
        </div>

        <h2><ClipboardCheck size={20} aria-hidden="true" className="heading-icon" />Questions to confirm before buying</h2>
        <ul className="project-checklist">
          <li>Applicable layout approvals and registration numbers (verify directly against official portals)</li>
          <li>Exact plot dimensions, facing, survey number and current availability</li>
          <li>Total pricing, registration expenses and payment schedule</li>
          <li>Site boundary marking, access road status and current development condition</li>
          <li>Title chain, link documents and bank-loan eligibility if financing is needed</li>
        </ul>

        <div className="section-subhead">
          <h2>Project photographs</h2>
          <Link className="text-link" to="/gallery">Open full gallery <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <p className="image-source-note">Photographs below are from the existing Keshav Projects website gallery; their captions do not imply legal status, plot availability or specific infrastructure.</p>
        <div className="project-photo-grid">
          {project.images.map((src, index) => (
            <PropertyImage
              key={src}
              src={src}
              alt={`${project.name} photo ${index + 1} at ${project.location}`}
              aspectRatio="4 / 3"
              loading="lazy"
              attribution={`Published website gallery · image ${index + 1}`}
            />
          ))}
        </div>

        <h2>Frequently asked questions</h2>
        <div className="project-faq-list">
          {faqs.map(item => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </article>

      <aside className="project-contact-card">
        <span className="eyebrow">ASK ABOUT {project.name.toUpperCase()}</span>
        <h2>Want current details?</h2>
        <p>Speak with Keshav Projects about plot sizes, pricing, documents and arranging a site visit to {project.location}.</p>
        <a className="button primary" href={phoneHref()}><Phone size={17} aria-hidden="true" />Call {businessConfig.phone}</a>
        <WhatsAppLink project={project} message="Hello, please share current details for" />
        <Link className="button secondary" to={`/contact?project=${project.slug}`}>Request site visit <ArrowRight size={16} aria-hidden="true" /></Link>
        <button className="button secondary" type="button" onClick={copy}><Share2 size={17} aria-hidden="true" />{copied ? 'Link copied' : 'Copy project link'}</button>
        <p className="contact-card-small"><Clock3 size={15} aria-hidden="true" />Confirm the latest details with the team.</p>
      </aside>
    </section>
  </>
}

export function EnquiryPage() {
  const breadcrumbs = getBreadcrumbsForPath('/contact') ?? []
  return <>
    <section className="contact-hero">
      <PropertyImage
        src={publishedProjects[0].images[3] ?? publishedProjects[0].cover_image}
        alt={`Internal road view at ${publishedProjects[0].name}, ${publishedProjects[0].location}`}
        aspectRatio="16 / 5"
        loading="eager"
      />
      <div className="contact-hero-copy">
        <Breadcrumbs items={breadcrumbs} light />
        <span className="eyebrow light">KESHAV PROJECTS · HYDERABAD</span>
        <h1>Contact Keshav Projects</h1>
        <p>Ask about {publishedProjects[0].name} at {publishedProjects[0].location}, check current details or request a site visit.</p>
        <div className="contact-hero-actions">
          <a className="button white-button" href={phoneHref()}><Phone size={17} aria-hidden="true" />Call {businessConfig.phone}</a>
          <WhatsAppLink message="Hello, I would like help finding a property with Keshav Projects" />
        </div>
      </div>
    </section>
    <section className="content-section contact-page-layout">
      <div className="contact-intro">
        <span className="eyebrow">GET IN TOUCH</span>
        <h2>How can we help?</h2>
        <p>Share a few details and we’ll help direct your enquiry. The form only confirms submission when a configured backend accepts it.</p>
        <div className="contact-method"><span className="contact-method-icon"><Phone aria-hidden="true" /></span><div><small>Call our team</small><a href={phoneHref()}>{businessConfig.phone}</a></div></div>
        <div className="contact-method"><span className="contact-method-icon"><MessageCircle aria-hidden="true" /></span><div><small>WhatsApp us</small><a href={whatsappHref('Hello, I would like to ask about Keshav Projects')} target="_blank" rel="noreferrer">Start a WhatsApp conversation</a></div></div>
        <div className="contact-method"><span className="contact-method-icon"><MapPin aria-hidden="true" /></span><div><small>Service area</small><span>{businessConfig.location}</span></div></div>
      </div>
      <EnquiryForm />
    </section>
  </>
}

const emptySubscribe = () => () => {}
function useIsHydrated() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false)
}

function EnquiryForm() {
  const [searchParams] = useSearchParams()
  const isHydrated = useIsHydrated()
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'not-configured' | 'error'>('idle')
  const [form, setForm] = useState<{ name: string; phone: string; email: string; project: string | null; type: string; message: string; date: string; consent: boolean }>({
    name: '',
    phone: '',
    email: '',
    project: null,
    type: 'GENERAL',
    message: '',
    date: '',
    consent: false,
  })
  const [errorMessage, setErrorMessage] = useState('')

  const requestedSlug = isHydrated ? (searchParams.get('project') ?? '') : ''
  const validQuerySlug = requestedSlug && publishedProjects.some(project => project.slug === requestedSlug)
    ? requestedSlug
    : ''
  const effectiveProject = form.project ?? validQuerySlug

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!form.consent) return
    if (!supabase) { setStatus('not-configured'); return }
    setStatus('submitting')
    setErrorMessage('')
    const selectedProject = publishedProjects.find(item => item.slug === effectiveProject)
    const composedMessage = selectedProject && !form.message.includes(selectedProject.name)
      ? `[Project: ${selectedProject.name}] ${form.message.trim()}`.trim()
      : form.message.trim() || null
    const { error } = await supabase.from('enquiries').insert({
      name: form.name.trim(), phone: form.phone.trim(), email: form.email.trim() || null,
      project_id: null, enquiry_type: form.type, message: composedMessage,
      preferred_date: form.date || null, consent: form.consent,
    })
    if (error) { setStatus('error'); setErrorMessage('The enquiry could not be sent. Please call or WhatsApp the team instead.'); return }
    setStatus('success')
  }

  if (status === 'success') {
    return (
      <div className="enquiry-form form-feedback" role="status">
        <CheckCircle2 aria-hidden="true" />
        <span className="eyebrow">ENQUIRY SENT</span>
        <h2>Thank you for getting in touch.</h2>
        <p>Your enquiry was accepted. Contact the team directly if your request is time-sensitive.</p>
        <a className="button primary" href={phoneHref()}><Phone size={17} aria-hidden="true" />Call {businessConfig.phone}</a>
      </div>
    )
  }

  return <form className="enquiry-form contact-form" onSubmit={submit}>
    <div className="form-heading"><h2>Send an enquiry</h2><p>Fields marked with * are required.</p></div>
    <label>Full name *<input required autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label>
    <div className="form-two-columns">
      <label>Mobile number *<input required inputMode="tel" autoComplete="tel" pattern="[0-9 +()-]{10,}" value={form.phone} onChange={event => setForm({ ...form, phone: event.target.value })} /></label>
      <label>Email (optional)<input type="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} /></label>
    </div>
    <div className="form-two-columns">
      <label>Project (optional)
        <select value={effectiveProject} onChange={event => setForm({ ...form, project: event.target.value })}>
          <option value="">General enquiry</option>
          {publishedProjects.map(item => <option key={item.id} value={item.slug}>{item.name}</option>)}
        </select>
      </label>
      <label>Enquiry type
        <select value={form.type} onChange={event => setForm({ ...form, type: event.target.value })}>
          <option value="GENERAL">General enquiry</option>
          <option value="SITE_VISIT">Site visit</option>
          <option value="PRICE">Pricing</option>
          <option value="BROCHURE">Project documents</option>
        </select>
      </label>
    </div>
    <label>Preferred site visit date (optional)<input type="date" value={form.date} onChange={event => setForm({ ...form, date: event.target.value })} /></label>
    <label>What would you like to know?<textarea value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} placeholder="Tell us what kind of project or property you are looking for." /></label>
    <label className="consent-row"><input type="checkbox" required checked={form.consent} onChange={event => setForm({ ...form, consent: event.target.checked })} /><span>I agree to be contacted about this enquiry.</span></label>
    {status === 'not-configured' && <div className="form-notice" role="status"><strong>Online enquiry is not configured yet.</strong><span>Your details were not sent. Please use the call or WhatsApp options.</span></div>}
    {status === 'error' && <div className="form-error" role="alert">{errorMessage}</div>}
    <button className="button primary full" type="submit" disabled={status === 'submitting'}>{status === 'submitting' ? 'Sending enquiry…' : 'Send enquiry'}<ArrowRight size={17} aria-hidden="true" /></button>
    <p className="form-privacy">Your contact details are used only to respond to this enquiry.</p>
  </form>
}

export function SimplePage({ title, children }: { title: string; children?: ReactNode }) {
  const { pathname } = useLocation()
  const breadcrumbs = getBreadcrumbsForPath(pathname)
  return (
    <div className="simple-page">
      <div className="simple-page-heading">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <span className="eyebrow">KESHAV PROJECTS</span>
        <h1>{title}</h1>
      </div>
      <div className="simple-content">{children || <p>Content and official details will be added after owner verification.</p>}</div>
    </div>
  )
}

export function GalleryPage() {
  const [active, setActive] = useState<{ src: string; title: string } | null>(null)
  const [filter, setFilter] = useState('ALL')
  const breadcrumbs = getBreadcrumbsForPath('/gallery') ?? []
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
    <section className="gallery-page-hero">
      <div>
        <Breadcrumbs items={breadcrumbs} light />
        <span className="eyebrow light">PROJECT GALLERY</span>
        <h1>{project.name} Photo Gallery</h1>
        <p>Published photographs from the Keshav Projects website gallery for {project.location}.</p>
      </div>
      <PropertyImage
        src={project.cover_image}
        alt={`${project.name} hero photograph at ${project.location}`}
        aspectRatio="16 / 7"
        loading="eager"
      />
    </section>
    <section className="content-section gallery-page-content">
      <div className="gallery-page-heading">
        <div>
          <span className="eyebrow">PUBLISHED PROJECT PHOTOS</span>
          <h2>{project.name}</h2>
          <p><MapPin size={16} aria-hidden="true" />{project.location}</p>
        </div>
        <label className="gallery-filter">
          <span>Gallery view</span>
          <select value={filter} onChange={event => setFilter(event.target.value)}>
            <option value="ALL">All project photographs</option>
            <option value={project.slug}>{project.name}</option>
          </select>
        </label>
      </div>
      <p className="image-source-note">Photos are reused from the existing public website gallery. They are not evidence of approval status, current availability or a specific plot’s condition.</p>
      <div className="premium-gallery-grid">
        {shown.map(({ src, index }) => (
          <button
            className="premium-gallery-item"
            type="button"
            key={src}
            onClick={() => setActive({ src, title: `${project.name} · Photo ${index + 1}` })}
          >
            <PropertyImage
              src={src}
              alt={`${project.name} gallery photo ${index + 1} at ${project.location}`}
              aspectRatio={index === 0 ? '4 / 3' : '3 / 2'}
              loading="lazy"
            />
            <span>{project.name} · Photo {index + 1}</span>
          </button>
        ))}
      </div>
      <div className="gallery-bottom-actions">
        <Link className="button primary" to={`/projects/${project.slug}`}>Explore {project.name} <ArrowRight size={16} aria-hidden="true" /></Link>
        <WhatsAppLink project={project} message="Please share current information about" />
      </div>
    </section>
    {active && (
      <div className="lightbox" role="dialog" aria-modal="true" aria-label="Project photo preview" onClick={() => setActive(null)}>
        <button className="lightbox-close" type="button" aria-label="Close image preview" onClick={() => setActive(null)}>×</button>
        <figure onClick={event => event.stopPropagation()}>
          <PropertyImage src={active.src} alt={active.title} aspectRatio="16 / 9" loading="eager" />
          <figcaption>{active.title}</figcaption>
        </figure>
      </div>
    )}
  </>
}

export function AboutPage() {
  const project = publishedProjects[0]
  const breadcrumbs = getBreadcrumbsForPath('/about') ?? []
  return <>
    <section className="about-hero">
      <PropertyImage
        src={project.images[4] ?? project.cover_image}
        alt={`Open-plot landscape from ${project.name} at ${project.location}`}
        aspectRatio="16 / 6"
        loading="eager"
        attribution={projectPhotoAttribution}
      />
      <div className="about-hero-content">
        <Breadcrumbs items={breadcrumbs} light />
        <span className="eyebrow light">ABOUT KESHAV PROJECTS</span>
        <h1>Local property guidance in Hyderabad, with the details in view.</h1>
        <p>We help prospective buyers explore open-plot enquiries around Hyderabad, Kadthal and Maisigandi.</p>
        <Link className="button white-button" to="/contact">Talk to our team <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="content-section about-intro-grid">
      <div><span className="eyebrow">WHO WE ARE</span><h2>A practical place to begin your property search.</h2></div>
      <div>
        <p>Keshav Projects presents its own project opportunities and can assist with brokerage enquiries for third-party properties in the Hyderabad region. Our currently published listing is <Link className="inline-text-link" to={`/projects/${project.slug}`}>{project.name}</Link> at {project.location}.</p>
        <p>We share available project information, help customers raise questions and support requests to visit a site. Specific pricing, availability, approvals and legal information should be confirmed directly before a decision.</p>
        <p className="independence-note">Keshav Projects is an independent real-estate business and does not claim official affiliation with any government Future City initiative.</p>
      </div>
    </section>
    <section className="content-section process-section">
      <div className="section-heading"><div><span className="eyebrow">OUR APPROACH</span><h2>Clear steps, helpful conversations.</h2></div></div>
      <div className="process-steps">
        <article><span>01</span><h3>Understand your requirements</h3><p>Tell us about the kind of property, location and timing you have in mind.</p></article>
        <article><span>02</span><h3>Review available information</h3><p>Discuss the listing source and the facts that are available for confirmation.</p></article>
        <article><span>03</span><h3>Plan the next step</h3><p>Ask follow-up questions or request a suitable project visit.</p></article>
      </div>
    </section>
    <section className="content-section transparency-band">
      <ShieldCheck aria-hidden="true" />
      <div>
        <h2>Transparency before promotion.</h2>
        <p>Unverified legal, approval, location, pricing and availability claims are not treated as confirmed facts.</p>
      </div>
    </section>
    <section className="contact-banner">
      <div>
        <span className="eyebrow light">WE’RE HERE TO HELP</span>
        <h2>Let’s find the right property for you.</h2>
        <p>Talk directly with Keshav Projects about your enquiry.</p>
      </div>
      <div className="contact-banner-actions">
        <a className="button white-button" href={phoneHref()}><Phone size={17} aria-hidden="true" />{businessConfig.phone}</a>
        <WhatsAppLink message="Hello, I would like to know more about Keshav Projects" />
      </div>
    </section>
  </>
}
