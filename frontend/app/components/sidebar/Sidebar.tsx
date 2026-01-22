'use client'
import Button from '../common/Button'
import NavLink from './NavLink'
import { LogOut, Home, Briefcase } from 'lucide-react'
import { useRouter } from 'next/navigation'


export default function Sidebar() {
  const router = useRouter()
  const signOut = () => {
    router.push('/auth/login')
  }
  return (
    <aside className="w-64 h-full bg-white flex flex-col justify-between shadow-xl/20 p-4">
      <nav className="space-y-2">
        <NavLink
          href="/pages/dashboard"
          label="Dashboard"
          icon={<Home className="w-5 h-5" />}
        />
        <NavLink
          href="/pages/jobs"
          label="Jobs"
          icon={<Briefcase className="w-5 h-5" />}
        />
      </nav>
      <Button
        label="Logout"
        onClick={() => signOut()}
        variant="primary"
        disabled={false}
        type="button"
        buttonClass="w-full bg-red-500 flex gap-2 items-center justify-center p-2 
        rounded-md cursor-pointer hover:bg-red-600 transition-colors duration-200 
        disabled:opacity-50 disabled:cursor-not-allowed text-white"
        startIcon={<LogOut className="w-5 h-5 text-white" />}
      />
    </aside>
  )
}
