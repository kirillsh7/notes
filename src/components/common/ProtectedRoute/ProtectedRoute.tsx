import { Navigate, useLocation } from 'react-router-dom'
import type { ProtectedRouteProps } from '../../../types/router'
import { useAuth } from '../../../context/AuthProvider'

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const location = useLocation()
  const { user } = useAuth()
  if (!user) {
    return (
      <Navigate
        to='/login'
        state={{ from: location }}
        replace
      />
    )
  }

  return <div>{children}</div>
}
