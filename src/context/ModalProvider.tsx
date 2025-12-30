import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import type { ModalContextType, ModalConfig } from '../types/modal'

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}

interface ModalProviderProps {
  children: ReactNode
}

const defaultModalConfig: ModalConfig = {
  title: '',
  message: '',
  confirmText: 'Подтвердить',
  cancelText: 'Отмена',
  type: 'confirm',
  showCloseButton: true,
  preventCloseOnOverlayClick: false,
}

const ModalProvider: React.FC<ModalProviderProps> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [modalConfig, setModalConfig] = useState<ModalConfig | null>(null)

  const openModal = useCallback((config: ModalConfig) => {
    setModalConfig({
      ...defaultModalConfig,
      ...config,
    })
    setIsOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setIsOpen(false)
    setTimeout(() => setModalConfig(null), 300)
  }, [])

  const confirmModal = useCallback(() => {
    if (modalConfig?.onConfirm) {
      modalConfig.onConfirm()
    }
    closeModal()
  }, [modalConfig, closeModal])

  const cancelModal = useCallback(() => {
    if (modalConfig?.onCancel) {
      modalConfig.onCancel()
    }
    closeModal()
  }, [modalConfig, closeModal])

  const value: ModalContextType = {
    isOpen,
    modalConfig,
    openModal,
    closeModal,
    confirmModal,
    cancelModal,
  }

  return <ModalContext.Provider value={value}>{children}</ModalContext.Provider>
}

export default ModalProvider
