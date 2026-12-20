import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { PublicLayout } from '../components/Layout'
import { SeoHead } from '../components/SeoHead'
import { AboutPage, EnquiryPage, GalleryPage, HomePage, ProjectDetailPage, ProjectsPage, PropertiesPage, SimplePage } from '../features/public/RedesignedPages'
import { AdminNotFound, Dashboard, Leads, Login, Settings } from '../features/admin/pages'
import { AdminProjects, ProjectEditor } from '../features/projects/AdminPages'
import { MediaPage } from '../features/media/MediaPage'
import { MarketingStudio } from '../features/marketing-studio/MarketingStudio'

export function AppRoutes() {
  return <>
    <SeoHead />
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<EnquiryPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/privacy-policy" element={<SimplePage title="Privacy policy"><p>Customer information is used to respond to property and site-visit enquiries. A production privacy policy will be finalized before public launch.</p></SimplePage>} />
        <Route path="/terms" element={<SimplePage title="Terms"><p>All property details must be verified by the owner before publication. Demo content is not an offer or legal representation.</p></SimplePage>} />
        <Route path="*" element={<SimplePage title="404 — Page not found"><p>The page you requested could not be found.</p><Link className="button primary" to="/">Return home</Link></SimplePage>} />
      </Route>
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin/dashboard" element={<Dashboard />} />
      <Route path="/admin/projects" element={<AdminProjects />} />
      <Route path="/admin/projects/new" element={<ProjectEditor />} />
      <Route path="/admin/projects/:id/edit" element={<ProjectEditor />} />
      <Route path="/admin/media" element={<MediaPage />} />
      <Route path="/admin/marketing" element={<MarketingStudio />} />
      <Route path="/admin/leads" element={<Leads />} />
      <Route path="/admin/settings" element={<Settings />} />
      <Route path="/admin/*" element={<AdminNotFound />} />
    </Routes>
  </>
}

export function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
