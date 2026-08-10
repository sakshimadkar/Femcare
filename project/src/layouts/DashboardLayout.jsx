import { Outlet } from 'react-router-dom'

export default function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background">
      <main className="container-page py-8">
        <Outlet />
      </main>
    </div>
  )
}
