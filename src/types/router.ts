import type { ReactElement, ReactNode } from 'react'

export interface RouteConfig {
  path: string
  element: ReactElement
  isAuth?: boolean
}

export interface ProtectedRouteProps {
  children: ReactNode
}
