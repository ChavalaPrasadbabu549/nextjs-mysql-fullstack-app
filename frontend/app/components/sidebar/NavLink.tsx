'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NavLinkProps } from '@/types'

export default function NavLink({ href, label, icon }: NavLinkProps) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-2 rounded-md transition
        ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'}
      `}
    >
      {icon}
      {label}
    </Link>
  )
}
