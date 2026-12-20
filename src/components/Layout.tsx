import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { ArrowRight, Home as HomeIcon, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { businessConfig, phoneHref, whatsappHref } from '../config/business'

export function Header() {
  const [open, setOpen] = useState(false)
  const nav = [['/', 'Home'], ['/projects', 'Projects'], ['/properties', 'Properties'], ['/about', 'About'], ['/gallery', 'Gallery'], ['/contact', 'Contact']]

  useEffect(() => {
    const close = () => setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('resize', close)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('resize', close)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  return <header className="site-header">
    <div className="nav-wrap">
      <Link className="brand" to="/" aria-label="Keshav Projects home">
        <span className="brand-mark">KP</span>
        <span><strong>{businessConfig.name}</strong><small>Real Estate · Hyderabad</small></span>
      </Link>
      <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{to === '/' && <HomeIcon size={16} aria-hidden="true" />}{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        {businessConfig.phone && <a className="header-call" href={phoneHref()} aria-label={`Call Keshav Projects at ${businessConfig.phone}`}><Phone size={17} /><span>Call</span></a>}
        {businessConfig.whatsapp && <a className="header-whatsapp" href={whatsappHref('Hello, I would like to know about Keshav Projects')} target="_blank" rel="noreferrer"><MessageCircle size={17} /><span>WhatsApp</span></a>}
        {!businessConfig.whatsapp && <Link className="header-whatsapp" to="/contact"><MessageCircle size={17} /><span>Enquire</span></Link>}
      </div>
    </div>
  </header>
}

export function Footer() {
  return <>
    <section className="public-quote" aria-labelledby="public-quote-heading">
      <div className="public-quote-inner">
        <span className="public-quote-brand">KESHAV PROJECTS</span>
        <h2 id="public-quote-heading">DON'T JUST DREAM ABOUT YOUR FUTURE. OWN A PIECE OF IT.</h2>
        <p>Your future begins with the land you choose today.</p>
        <div className="public-quote-actions">
          <Link className="button quote-projects-button" to="/projects">Explore Our Projects <ArrowRight size={17} aria-hidden="true" /></Link>
          <a className="button quote-whatsapp-button" href={whatsappHref('Hello Keshav Projects, I visited your website and would like to know more about our available plots and projects. Please share the details.')} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" />Enquire Now</a>
        </div>
      </div>
    </section>
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/"><span className="brand-mark">KP</span><span><strong>{businessConfig.name}</strong><small>{businessConfig.location}</small></span></Link>
          <p>Project guidance for customers exploring open plot opportunities in Hyderabad. Information is presented only with appropriate verification.</p>
        </div>
        <div><strong>Explore</strong><Link to="/">Home</Link><Link to="/projects">Projects</Link><Link to="/projects/bharath-future-city">Bharath Future City</Link><Link to="/properties">Properties</Link><Link to="/about">About us</Link><Link to="/gallery">Gallery</Link></div>
        <div><strong>Enquiries</strong><Link to="/contact">Contact &amp; site visits</Link><Link to="/projects/bharath-future-city">Kadthal – Maisigandi plots</Link><Link to="/gallery">Project photographs</Link><Link to="/about">How we work</Link></div>
        <div className="footer-contact"><strong>Contact Keshav Projects</strong><a href={phoneHref()}><Phone size={15} />{businessConfig.phone}</a><a href={whatsappHref('Hello, I would like to know about Keshav Projects')} target="_blank" rel="noreferrer"><MessageCircle size={15} />WhatsApp us</a><span>Hyderabad, Telangana</span><Link to="/privacy-policy">Privacy policy</Link><Link to="/terms">Terms</Link></div>
      </div>
      <div className="copyright">© {new Date().getFullYear()} {businessConfig.name}. All rights reserved.</div>
    </footer>
  </>
}

export function PublicLayout({ children }: { children?: ReactNode }) {
  return <><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content">{children ?? <Outlet />}</main><Footer /></>
}
