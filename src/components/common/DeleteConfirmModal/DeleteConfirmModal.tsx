// DeleteConfirmModal.tsx (macOS стиль)
import React from 'react'
import { useNotes } from '../context/NotesProvider'
import styles from './DeleteConfirmModal.module.css'

const DeleteConfirmModal: React.FC = () => {
  const { deleteModalOpen, cancelDelete, confirmDelete, selectedNote, noteToDelete } = useNotes()

  if (!deleteModalOpen) return null

  const note = selectedNote?.id === noteToDelete ? selectedNote : null

  return (
    <div className={styles.macosModalOverlay}>
      <div className={styles.macosModal}>
        <div className={styles.modalHeader}>
          <div className={styles.windowControls}>
            <div
              className={`${styles.controlButton} ${styles.close}`}
              onClick={cancelDelete}
            />
            <div className={`${styles.controlButton} ${styles.minimize}`} />
            <div className={`${styles.controlButton} ${styles.expand}`} />
          </div>
          <div className={styles.modalTitle}>Удалить заметку</div>
        </div>

        <div className={styles.modalBody}>
          <div className={styles.iconContainer}>
            <div className={styles.warningIcon}>⚠️</div>
          </div>

          <div className={styles.textContainer}>
            <h3>Вы уверены, что хотите удалить эту заметку?</h3>
            <p className={styles.noteTitle}>"{note?.title || 'Без названия'}"</p>
            <p className={styles.warningText}>Это действие нельзя отменить.</p>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button
            className={styles.secondaryButton}
            onClick={cancelDelete}
          >
            Отмена
          </button>
          <button
            className={styles.destructiveButton}
            onClick={confirmDelete}
          >
            Удалить
          </button>
        </div>
      </div>
    </div>
  )
}
