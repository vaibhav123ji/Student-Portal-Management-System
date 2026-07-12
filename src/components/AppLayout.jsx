import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function AppLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-paper">
      <Sidebar />
      <div className="flex-1 min-w-0">
        <Navbar title={title} subtitle={subtitle} />
        <main className="px-6 md:px-10 py-8">{children}</main>
      </div>
    </div>
  )
}
