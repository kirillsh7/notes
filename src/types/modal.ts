export type ModalType = 'delete' | 'confirm' | 'info' | 'warning' | 'custom'

export interface ModalConfig {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  type?: ModalType
  onConfirm?: () => void
  onCancel?: () => void
  showCloseButton?: boolean
  preventCloseOnOverlayClick?: boolean
  data?: any
}

export interface ModalContextType {
  isOpen: boolean
  modalConfig: ModalConfig | null
  openModal: (config: ModalConfig) => void
  closeModal: () => void
  confirmModal: () => void
  cancelModal: () => void
}
