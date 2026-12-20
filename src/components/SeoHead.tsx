import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getRouteSeo, SITE_NAME } from '../config/seo'

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    element.setAttribute('data-seo-managed', 'true')
    document.head.appendChild(element)
  }
  element.content = content
}

function removeMeta(selector: string) {
  document.head.querySelectorAll(selector).forEach(node => node.remove())
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!element) {
    element = document.createElement('link')
    element.rel = rel
    element.setAttribute('data-seo-managed', 'true')
    document.head.appendChild(element)
  }
  element.href = href
}

function removeLink(rel: string) {
  document.head.querySelectorAll(`link[rel="${rel}"]`).forEach(node => node.remove())
}

export function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seo = getRouteSeo(pathname)
    document.title = seo.title

    upsertMeta('meta[name="description"]', 'name', 'description', seo.description)
    upsertMeta('meta[name="robots"]', 'name', 'robots', seo.robots)
    if (seo.canonical) {
      upsertLink('canonical', seo.canonical)
    } else {
      removeLink('canonical')
    }

    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME)
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', seo.ogType)
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.title)
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.description)
    if (seo.canonical) {
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', seo.canonical)
    } else {
      removeMeta('meta[property="og:url"]')
    }
    upsertMeta('meta[property="og:locale"]', 'property', 'og:locale', 'en_IN')

    if (seo.ogImage && seo.ogImageAlt) {
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', seo.ogImage)
      upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', seo.ogImageAlt)
      upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image')
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage)
      upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', seo.ogImageAlt)
    } else {
      removeMeta('meta[property="og:image"]')
      removeMeta('meta[property="og:image:alt"]')
      upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary')
      removeMeta('meta[name="twitter:image"]')
      removeMeta('meta[name="twitter:image:alt"]')
    }

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title)
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description)

    // Remove previously injected JSON-LD blocks before rendering route-specific ones
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo-jsonld="true"]')
      .forEach(node => node.remove())

    seo.jsonLd.forEach(schema => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-jsonld', 'true')
      script.textContent = JSON.stringify(schema)
      document.head.appendChild(script)
    })
  }, [pathname])

  return null
}
