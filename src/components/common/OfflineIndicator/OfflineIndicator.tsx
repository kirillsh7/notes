import React from 'react'
import { useNotes } from '../../../context/NotesProvider'
import styles from './OfflineIndicator.module.css'

export const OfflineIndicator: React.FC = () => {
  const { isOnline, handleForceSync, isLoading } = useNotes()

  if (isLoading || isOnline) return null

  return (
    <div className={styles.offlineIndicator}>
      <div className={styles.content}>
        <span className={styles.icon}>📶</span>
        <span className={styles.text}>Работаем в оффлайн режиме</span>
      </div>
      <button
        className={styles.syncButton}
        onClick={handleForceSync}
        title='Попробовать синхронизировать'
      >
        🔄
      </button>
    </div>
  )
}
