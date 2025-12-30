import { memo, useCallback } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { RouteConfig } from '../types/router'
import { Main } from '../pages/Main/Main'
import { Login } from '../pages/Login/Login'
import { ProtectedRoute } from '../components/common/ProtectedRoute/ProtectedRoute'

const routerConfig: RouteConfig[] = [
  {
    path: '/',
    element: <Main />,
    isAuth: true,
  },
  {
    path: '/login',
    element: <Login />,
  },
]

const AppRouterProvider = () => {
  const callbackRouter = useCallback(({ element, isAuth, path }: RouteConfig) => {
    return (
      <Route
        path={path}
        element={isAuth ? <ProtectedRoute>{element}</ProtectedRoute> : element}
      />
    )
  }, [])
  return <Routes>{routerConfig.map(callbackRouter)}</Routes>
}

export default memo(AppRouterProvider)
