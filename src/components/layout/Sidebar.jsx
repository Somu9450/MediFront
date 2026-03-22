import { useEffect, useRef } from 'react'
import { FiActivity, FiCalendar, FiGrid, FiMessageSquare, FiSearch, FiUser } from 'react-icons/fi'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', icon: FiGrid, label: 'Dashboard' },
  { to: '/search', icon: FiSearch, label: 'Find Doctor' },
  { to: '/appointments', icon: FiCalendar, label: 'Appointments' },
  { to: '/assistant', icon: FiMessageSquare, label: 'AI View' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
]

function Sidebar({ open, onClose }) {
  const location = useLocation()
  const drawerRef = useRef(null)

  useEffect(() => {
    if (!open) {
      return
    }

    const handlePointerDown = (event) => {
      const drawer = drawerRef.current
      if (!drawer) {
        return
      }

      if (!drawer.contains(event.target)) {
        onClose()
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('touchstart', handlePointerDown)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('touchstart', handlePointerDown)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onClose, open])

  const sidebarContent = (
    <aside className="flex h-full w-20 flex-col items-center rounded-r-3xl bg-gradient-to-b from-indigo-600 to-blue-500 py-6 shadow-2xl">
      <div className="mb-8 grid h-11 w-11 place-items-center rounded-2xl bg-white/20 text-white">
        <FiActivity size={22} />
      </div>

      <nav className="flex flex-1 flex-col items-center gap-3">
        {navItems.map((item) => {
          const active =
            location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to))
          return (
            <Link
              key={item.to}
              to={item.to}
              title={item.label}
              onClick={onClose}
              className={`grid h-11 w-11 place-items-center rounded-xl transition ${
                active
                  ? 'bg-white text-indigo-600 shadow-lg'
                  : 'text-white/90 hover:bg-white/20 hover:text-white'
              }`}
            >
              <item.icon size={18} />
            </Link>
          )
        })}
      </nav>
    </aside>
  )

  return (
    <>
      <div className="fixed left-0 top-0 z-40 hidden h-screen md:block">{sidebarContent}</div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-gray-900/50"
            onClick={onClose}
          />
          <div ref={drawerRef} className="relative h-full w-fit">{sidebarContent}</div>
        </div>
      )}
    </>
  )
}

export default Sidebar
