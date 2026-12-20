import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { BreadcrumbItem } from '../config/seo'

type BreadcrumbsProps = {
  items: BreadcrumbItem[]
  light?: boolean
}

export function Breadcrumbs({ items, light = false }: BreadcrumbsProps) {
  if (!items.length) return null

  return (
    <nav
      className={light ? 'detail-breadcrumb breadcrumb-light' : 'detail-breadcrumb breadcrumb-dark'}
      aria-label="Breadcrumb"
    >
      <ol className="breadcrumb-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.path} className="breadcrumb-item">
              {index > 0 && <ChevronRight size={14} aria-hidden="true" />}
              {isLast ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link to={item.path}>{item.name}</Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
