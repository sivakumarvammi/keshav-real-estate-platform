/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './i18n'
import { AppRoutes } from './app/App'

export {
  buildRobotsTxt,
  buildSitemapXml,
  getPrerenderAdminPaths,
  getPrerenderPublicPaths,
  getRouteSeo,
  SITE_NAME,
} from './config/seo'

export function render(url: string): string {
  const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } })
  return renderToString(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </QueryClientProvider>
    </StrictMode>,
  )
}
