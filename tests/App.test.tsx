import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { App } from '../src/app/App.tsx'
import { ProjectTrustBadges } from '../src/components/ProjectTrustBadges'
import { publishedProjects } from '../src/data/publishedProjects'

function renderAt(path: string) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

describe('Keshav Projects public and admin routes', () => {
  it('only displays trust badges for independently verified claims with required details', () => {
    const project = {
      ...publishedProjects[0],
      dtcpStatus: 'VERIFIED' as const,
      dtcpApprovalNumber: 'DTCP-123',
      dtcpVerifiedAt: '2026-12-01',
      reraStatus: 'PENDING_VERIFICATION' as const,
      reraRegistrationNumber: 'RERA-456',
      reraVerifiedAt: '2026-12-01',
      bankLoanStatus: 'VERIFIED' as const,
      bankNames: ['Example Bank'],
      bankConfirmationDate: '2026-12-01',
    }

    render(<ProjectTrustBadges project={project} />)
    expect(screen.getByText('DTCP Approved')).toBeInTheDocument()
    expect(screen.queryByText('TS RERA Registered')).not.toBeInTheDocument()
    expect(screen.getByText('Bank Loan Available')).toBeInTheDocument()
    expect(screen.getByText(/financing is not guaranteed/i)).toBeInTheDocument()
  })

  it('hides verified badges when supporting owner verification details are missing', () => {
    const project = { ...publishedProjects[0], dtcpStatus: 'VERIFIED' as const }

    const { container } = render(<ProjectTrustBadges project={project} />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the redesigned homepage with one shared public shell', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { name: /keshav projects — open plots in hyderabad/i })).toBeInTheDocument()
    expect(document.querySelectorAll('header.site-header')).toHaveLength(1)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: /explore our project locations/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /why choose keshav projects/i })).toBeInTheDocument()
    expect(screen.queryByText(/ratan tata green field road/i)).not.toBeInTheDocument()
  })

  it.each(['/projects', '/properties', '/projects/bharath-future-city', '/about', '/gallery', '/contact', '/privacy-policy', '/terms'])('renders exactly one public shell on %s', (path) => {
    renderAt(path)
    expect(document.querySelectorAll('header.site-header')).toHaveLength(1)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(1)
    expect(document.querySelectorAll('main#main-content')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: "DON'T JUST DREAM ABOUT YOUR FUTURE. OWN A PIECE OF IT." })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explore our projects/i })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: /enquire now/i })).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/919912999060\?text=/))
  })

  it.each(['/admin/dashboard', '/admin/projects', '/admin/media', '/admin/marketing', '/admin/leads', '/admin/settings'])('keeps the public shell off %s', (path) => {
    renderAt(path)
    expect(document.querySelectorAll('header.site-header')).toHaveLength(0)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(0)
    expect(screen.queryByRole('heading', { name: /don't just dream about your future/i })).not.toBeInTheDocument()
    expect(document.querySelectorAll('.admin-shell')).toHaveLength(1)
    expect(screen.getByText(/Authentication not connected/i)).toBeInTheDocument()
  })

  it('shows a real not-found state for an unknown project slug', () => {
    renderAt('/projects/not-a-real-project')
    expect(screen.getByRole('heading', { name: /this project is unavailable/i })).toBeInTheDocument()
  })

  it('sets project-specific title and social metadata on the detail page', () => {
    renderAt('/projects/bharath-future-city')
    expect(document.title).toBe('Bharath Future City | Keshav Projects')
    expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute('content', 'Bharath Future City | Keshav Projects')
    expect(document.querySelector('meta[property="og:image"]')).toHaveAttribute('content', expect.stringContaining('keshavprojects.com'))
  })

  it('prefills a project enquiry with the published project name', () => {
    renderAt('/projects/bharath-future-city')
    const projectWhatsApp = document.querySelector('.project-contact-card a[href^="https://wa.me/"]')
    expect(projectWhatsApp).toHaveAttribute('href', expect.stringContaining('919912999060'))
    expect(decodeURIComponent(projectWhatsApp?.getAttribute('href') ?? '')).toContain('Bharath Future City')
  })

  it('uses the configured phone and WhatsApp details', () => {
    renderAt('/contact')
    expect(screen.getByRole('link', { name: /call 9912999060/i })).toHaveAttribute('href', 'tel:9912999060')
    expect(screen.getByRole('link', { name: /start a whatsapp conversation/i })).toHaveAttribute('href', expect.stringContaining('https://wa.me/919912999060'))
  })

  it('keeps the public website English-only without a language switch', () => {
    renderAt('/')
    expect(screen.queryByRole('button', { name: /switch language/i })).not.toBeInTheDocument()
    expect(screen.queryByText('తెలుగు')).not.toBeInTheDocument()
    expect(document.querySelector('nav[aria-label="Main navigation"] a[href="/projects"]')).toBeInTheDocument()
  })

  it('clearly marks admin login as an unavailable preview and does not request credentials', () => {
    renderAt('/admin/login')
    expect(screen.getByRole('heading', { name: /owner sign-in unavailable/i })).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/does not accept or verify credentials/i)
    expect(screen.queryByLabelText(/email|password/i)).not.toBeInTheDocument()
    expect(document.querySelectorAll('header.site-header')).toHaveLength(0)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(0)
  })

  it('renders a public not-found page for unknown routes', () => {
    renderAt('/no-such-route')
    expect(screen.getByRole('heading', { name: /404 — page not found/i })).toBeInTheDocument()
    expect(document.querySelectorAll('header.site-header')).toHaveLength(1)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(1)
  })

  it('keeps unknown admin routes inside the admin layout', () => {
    renderAt('/admin/unknown')
    expect(screen.getByRole('heading', { name: /admin page not found/i })).toBeInTheDocument()
    expect(document.querySelectorAll('.admin-shell')).toHaveLength(1)
    expect(document.querySelectorAll('header.site-header')).toHaveLength(0)
    expect(document.querySelectorAll('footer.site-footer')).toHaveLength(0)
  })

  it('exposes Home, Properties and the linked logo from a public subpage', () => {
    renderAt('/about')
    expect(screen.getByRole('link', { name: /keshav projects home/i })).toHaveAttribute('href', '/')
    expect(document.querySelector('nav[aria-label="Main navigation"] a[href="/"]')).toHaveTextContent('Home')
    expect(document.querySelector('nav[aria-label="Main navigation"] a[href="/properties"]')).toHaveTextContent('Properties')
    expect(document.querySelector('nav[aria-label="Main navigation"] a[href="/about"]')).toHaveClass('active')
  })

  it('does not claim to submit enquiries when Supabase is not configured', async () => {
    const user = (await import('@testing-library/user-event')).default.setup()
    renderAt('/contact')
    await user.type(screen.getByLabelText(/full name/i), 'Test Customer')
    await user.type(screen.getByLabelText(/mobile number/i), '9876543210')
    await user.click(screen.getByRole('checkbox'))
    await user.click(screen.getByRole('button', { name: /send enquiry/i }))
    expect(screen.getByText(/online enquiry is not configured yet/i)).toBeInTheDocument()
    expect(screen.queryByText(/enquiry sent/i)).not.toBeInTheDocument()
  })
})
