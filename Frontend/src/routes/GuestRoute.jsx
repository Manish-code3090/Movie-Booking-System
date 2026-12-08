import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function GuestRoute() {
  const { user, ready } = useAuth()

  if (!ready) return <div>Loading...</div>

  if (user) {
    const fallback =
      user.role === 'owner' ? '/owner' :
      user.role === 'admin' ? '/admin' : '/'

    return <Navigate to={fallback} replace />
  }

  return <Outlet />
}