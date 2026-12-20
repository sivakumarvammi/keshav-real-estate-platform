import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeJsonForScript(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function buildHeadTags(seo, siteName) {
  const lines = [
    `<meta name="robots" content="${escapeHtml(seo.robots)}" data-seo-managed="true" />`,
  ]

  if (seo.canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" data-seo-managed="true" />`)
  }

  lines.push(
    `<meta property="og:site_name" content="${escapeHtml(siteName)}" data-seo-managed="true" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType)}" data-seo-managed="true" />`,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" data-seo-managed="true" />`,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" data-seo-managed="true" />`,
  )

  if (seo.canonical) {
    lines.push(`<meta property="og:url" content="${escapeHtml(seo.canonical)}" data-seo-managed="true" />`)
  }

  lines.push(`<meta property="og:locale" content="en_IN" data-seo-managed="true" />`)

  if (seo.ogImage && seo.ogImageAlt) {
    lines.push(
      `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" data-seo-managed="true" />`,
      `<meta property="og:image:alt" content="${escapeHtml(seo.ogImageAlt)}" data-seo-managed="true" />`,
      `<meta name="twitter:card" content="summary_large_image" data-seo-managed="true" />`,
      `<meta name="twitter:title" content="${escapeHtml(seo.title)}" data-seo-managed="true" />`,
      `<meta name="twitter:description" content="${escapeHtml(seo.description)}" data-seo-managed="true" />`,
      `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" data-seo-managed="true" />`,
      `<meta name="twitter:image:alt" content="${escapeHtml(seo.ogImageAlt)}" data-seo-managed="true" />`,
    )
  } else {
    lines.push(
      `<meta name="twitter:card" content="summary" data-seo-managed="true" />`,
      `<meta name="twitter:title" content="${escapeHtml(seo.title)}" data-seo-managed="true" />`,
      `<meta name="twitter:description" content="${escapeHtml(seo.description)}" data-seo-managed="true" />`,
    )
  }

  if (seo.preloadImage) {
    lines.push(
      `<link rel="preload" as="image" href="${escapeHtml(seo.preloadImage)}" fetchpriority="high" />`,
    )
  }

  for (const schema of seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json" data-seo-jsonld="true">${escapeJsonForScript(schema)}</script>`,
    )
  }

  return lines.join('\n    ')
}

function injectRouteHtml(template, routeHtml, seo, siteName) {
  let html = template
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    () => `<title>${escapeHtml(seo.title)}</title>`,
  )
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    () => `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  )
  html = html.replace('<!-- SEO_HEAD_INJECTION -->', () => buildHeadTags(seo, siteName))
  html = html.replace('<!-- SSR_OUTLET -->', () => routeHtml)
  return html
}

function outputFileForRoute(routePath) {
  if (routePath === '/') return path.join(distDir, 'index.html')
  if (routePath === '/404') return path.join(distDir, '404.html')
  const trimmed = routePath.replace(/^\/+|\/+$/g, '')
  return path.join(distDir, `${trimmed}.html`)
}

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = await fs.readFile(templatePath, 'utf8')

  const serverEntryPath = path.join(ssrDir, 'entry-server.js')
  const serverModule = await import(pathToFileURL(serverEntryPath).href)
  const {
    render,
    getRouteSeo,
    getPrerenderPublicPaths,
    getPrerenderAdminPaths,
    buildSitemapXml,
    buildRobotsTxt,
    SITE_NAME,
  } = serverModule

  const generated = []

  // 1. Prerender public routes (flat .html files match Cloudflare Pages clean URLs without trailing-slash redirects)
  for (const routePath of getPrerenderPublicPaths()) {
    const routeHtml = render(routePath)
    const seo = getRouteSeo(routePath)
    const html = injectRouteHtml(template, routeHtml, seo, SITE_NAME)
    const outPath = outputFileForRoute(routePath)
    await fs.mkdir(path.dirname(outPath), { recursive: true })
    await fs.writeFile(outPath, html, 'utf8')
    generated.push(path.relative(distDir, outPath))
  }

  // 2. Prerender genuine HTTP 404 fallback page (noindex, nofollow)
  {
    const notFoundHtml = render('/__not-found__')
    const notFoundSeo = getRouteSeo('/__not-found__')
    const html = injectRouteHtml(template, notFoundHtml, notFoundSeo, SITE_NAME)
    const outPath = path.join(distDir, '404.html')
    await fs.writeFile(outPath, html, 'utf8')
    generated.push('404.html')
  }

  // 3. Generate noindex admin fallback shell OUTSIDE /admin/* (avoids self-matching _redirects rule)
  {
    const adminFallbackSeo = {
      ...getRouteSeo('/admin/dashboard'),
      canonical: undefined,
    }
    const adminFallbackHtml = injectRouteHtml(template, '', adminFallbackSeo, SITE_NAME)
    const adminFallbackPath = path.join(distDir, 'admin-app.html')
    await fs.writeFile(adminFallbackPath, adminFallbackHtml, 'utf8')
    generated.push(path.relative(distDir, adminFallbackPath))

    for (const adminPath of getPrerenderAdminPaths()) {
      const seo = getRouteSeo(adminPath)
      const html = injectRouteHtml(template, '', seo, SITE_NAME)
      const outPath = outputFileForRoute(adminPath)
      await fs.mkdir(path.dirname(outPath), { recursive: true })
      await fs.writeFile(outPath, html, 'utf8')
      generated.push(path.relative(distDir, outPath))
    }
  }

  // 4. Write sitemap.xml and robots.txt from single source of truth
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), buildSitemapXml(), 'utf8')
  generated.push('sitemap.xml')
  await fs.writeFile(path.join(distDir, 'robots.txt'), buildRobotsTxt(), 'utf8')
  generated.push('robots.txt')

  // 5. Remove temporary SSR build artifacts
  await fs.rm(ssrDir, { recursive: true, force: true })

  console.log(`Prerendered ${generated.length} files:\n  - ${generated.join('\n  - ')}`)
}

main().catch(error => {
  console.error('Prerender failed:', error)
  process.exit(1)
})
