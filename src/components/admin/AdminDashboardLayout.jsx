import { useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminTopbar from './AdminTopbar'

function AdminDashboardLayout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100">
      <AdminSidebar open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <div className="w-full md:ml-20 md:w-[calc(100%-5rem)]">
        <div className="mx-auto w-full max-w-[1600px] px-3 pb-4 pt-3 md:px-5 md:pb-6 md:pt-5">
          <AdminTopbar onMenuToggle={() => setIsMobileMenuOpen((open) => !open)} />
          <section className="space-y-4">{children}</section>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardLayout
