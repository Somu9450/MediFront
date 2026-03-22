import { useState } from 'react'
import Navbar from '../Navbar'
import RightPanel from './RightPanel'
import Sidebar from './Sidebar'

function DashboardLayout({ children, showRightPanel = true }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar open={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      <div className="w-full md:ml-20 md:w-[calc(100%-5rem)]">
        <div className="mx-auto w-full max-w-[1600px] px-3 pb-4 pt-3 md:px-5 md:pb-6 md:pt-5">
          <Navbar onMenuToggle={() => setIsMobileMenuOpen((open) => !open)} />

          <div className={`grid gap-4 ${showRightPanel ? 'xl:grid-cols-[minmax(0,1fr)_19rem]' : ''}`}>
            <section className="min-w-0 space-y-4">{children}</section>
            {showRightPanel && (
              <div className="min-w-0">
                <RightPanel />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout
