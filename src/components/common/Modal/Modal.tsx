import React, { useEffect } from 'react'
import { useModal } from '../../../context/ModalProvider'
import styles from './Modal.module.css'

const Modal: React.FC = () => {
  const { isOpen, modalConfig, closeModal, confirmModal, cancelModal } = useModal()

  // Блокировка скролла при открытой модалке
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Закрытие по Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        closeModal()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [isOpen, closeModal])

  if (!isOpen || !modalConfig) return null

  const {
    title,
    message,
    confirmText,
    cancelText,
    type = 'confirm',
    showCloseButton = true,
    preventCloseOnOverlayClick = false,
  } = modalConfig

  const handleOverlayClick = (event: React.MouseEvent) => {
    if (event.target === event.currentTarget && !preventCloseOnOverlayClick) {
      closeModal()
    }
  }

  // Цвета в зависимости от типа модалки
  const getTypeStyles = () => {
    switch (type) {
      case 'delete':
      case 'warning':
        return styles.warning
      case 'info':
        return styles.info
      default:
        return styles.confirm
    }
  }

  return (
    <div
      className={styles.modalOverlay}
      onClick={handleOverlayClick}
    >
      <div className={`${styles.modal} ${getTypeStyles()}`}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>{title}</h3>
          {showCloseButton && (
            <button
              className={styles.closeButton}
              onClick={closeModal}
              aria-label='Закрыть'
            >
              ×
            </button>
          )}
        </div>

        <div className={styles.modalBody}>
          <div className={styles.message}>{message}</div>
        </div>

        <div className={styles.modalFooter}>
          {cancelText && (
            <button
              className={styles.cancelButton}
              onClick={cancelModal}
            >
              {cancelText}
            </button>
          )}
          <button
            className={styles.confirmButton}
            onClick={confirmModal}
            autoFocus
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Modal
