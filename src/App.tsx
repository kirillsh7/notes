import { BrowserRouter } from 'react-router-dom'
import AuthProvider from './context/AuthProvider'
import AppRouterProvider from './provider/AppRouterProvider'
import NotesProvider from './context/NotesProvider'
import ModalProvider from './context/ModalProvider'
function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <AuthProvider>
        <ModalProvider>
          <NotesProvider>
            <AppRouterProvider />
          </NotesProvider>
        </ModalProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
