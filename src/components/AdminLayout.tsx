import { useEffect, useState, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Building2, ChevronRight, FolderKanban, Image, LayoutDashboard, Menu, Settings, X, MessageSquareText, Sparkles } from 'lucide-react'
import { businessConfig } from '../config/business'

const adminNavigation = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/projects', label: 'Projects & properties', icon: FolderKanban },
  { to: '/admin/media', label: 'Media library', icon: Image },
  { to: '/admin/marketing', label: 'Marketing Studio', icon: Sparkles },
  { to: '/admin/leads', label: 'Enquiries & visits', icon: MessageSquareText },
]

function routeTitle(pathname: string): string {
  if (pathname.includes('/projects/new')) return 'New project'
  if (pathname.includes('/edit')) return 'Edit project'
  return adminNavigation.find(item => pathname.startsWith(item.to))?.label
    ?? (pathname === '/admin/settings' ? 'Business settings' : 'Workspace')
}

export function AdminLayout({ title, children }: { title: string; children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const currentTitle = title || routeTitle(location.pathname)
  const closeMenu = () => setMobileOpen(false)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileOpen(false) }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return <div className="admin-shell">
    <a className="skip-link" href="#admin-main">Skip to workspace</a>
    <aside className={mobileOpen ? 'admin-sidebar mobile-open' : 'admin-sidebar'} aria-label="Owner dashboard navigation">
      <Link className="brand admin-brand" to="/admin/dashboard" onClick={closeMenu}>
        <span className="brand-mark">KP</span>
        <span><strong>{businessConfig.name}</strong><small>Owner workspace</small></span>
      </Link>
      <p className="admin-nav-label">WORKSPACE</p>
      <nav>
        {adminNavigation.map(({ to, label, icon: Icon, end }) => <NavLink key={to} to={to} end={end} onClick={closeMenu}>
          <Icon size={18} aria-hidden="true"/><span>{label}</span>
        </NavLink>)}
      </nav>
      <div className="admin-sidebar-bottom">
        <NavLink to="/admin/settings" className={({ isActive }) => isActive ? 'admin-settings-link active' : 'admin-settings-link'} onClick={closeMenu}><Settings size={18} aria-hidden="true"/><span>Settings</span></NavLink>
        <Link className="admin-public-link" to="/" onClick={closeMenu}><Building2 size={17} aria-hidden="true"/><span>View public website</span></Link>
      </div>
    </aside>
    {mobileOpen && <button className="admin-mobile-backdrop" type="button" aria-label="Close navigation" onClick={closeMenu}/>}
    <div className="admin-main">
      <header className="admin-header">
        <button className="admin-mobile-menu" type="button" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        <div className="admin-header-titles"><div className="breadcrumb"><Link to="/admin/dashboard">Workspace</Link><ChevronRight size={14}/><span>{currentTitle}</span></div><h1>{currentTitle}</h1></div>
        <div className="admin-header-meta"><span className="admin-auth-notice">Preview · Authentication not connected</span><Link className="admin-profile" to="/admin/settings" aria-label="Business settings">KP</Link></div>
      </header>
      <main id="admin-main" className="admin-content"><section className="admin-page">{children}</section></main>
    </div>
  </div>
}
