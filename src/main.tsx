import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './i18n'
import './styles/design-system.css'
import './styles/responsive-fixes.css'
import { App } from './app/App'

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
const rootElement = document.getElementById('root')!

const appTree = (
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>
)

if (rootElement.firstElementChild) {
  hydrateRoot(rootElement, appTree)
} else {
  createRoot(rootElement).render(appTree)
}
