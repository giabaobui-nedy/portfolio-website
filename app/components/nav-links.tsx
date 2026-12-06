'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = {
  '/': {
    name: 'home',
  },
  '/work': {
    name: 'work',
  },
  '/projects': {
    name: 'projects',
  },
  '/blog': {
    name: 'blog',
  },
}

export function NavLinks() {
  const pathname = usePathname()

  return (
    <div className="flex flex-row space-x-0 sm:pr-10">
      {Object.entries(navItems).map(([path, { name }]) => {
        const active =
          path === '/' ? pathname === '/' : pathname.startsWith(path)
        return (
          <Link
            key={path}
            href={path}
            aria-current={active ? 'page' : undefined}
            className={`transition-all flex items-center relative min-h-11 sm:min-h-0 py-1 px-2 m-0.5 sm:m-1 ${
              active
                ? 'text-accent font-medium'
                : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            {name}
          </Link>
        )
      })}
    </div>
  )
}
