import { useNotes } from '../../../context/NotesProvider'
import { colors } from '../../../constants/colors'
import styles from './NewNoteModal.module.css'
export const NewNoteModal = () => {
  const {
    newNoteTitle,
    setNewNoteTitle,
    newNoteContent,
    setNewNoteContent,
    newNoteColor,
    setNewNoteColor,
    setShowNewNote,
    handleCreateNote,
  } = useNotes()

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.newNoteModal}>
        <div className={styles.modalHeader}>
          <h3>Новая заметка</h3>
          <button
            className={styles.closeBtn}
            onClick={() => setShowNewNote(false)}
          >
            ×
          </button>
        </div>

        <div className={styles.modalContent}>
          <input
            type='text'
            className={styles.modalTitleInput}
            placeholder='Заголовок'
            value={newNoteTitle}
            onChange={e => setNewNoteTitle(e.target.value)}
            autoFocus
          />

          <textarea
            className={styles.modalTextarea}
            placeholder='Содержание заметки...'
            value={newNoteContent}
            onChange={e => setNewNoteContent(e.target.value)}
            rows={6}
          />

          <div className={styles.colorSelection}>
            <p>Выберите цвет:</p>
            <div className={styles.colorOptions}>
              {colors.map(color => (
                <button
                  key={color}
                  className={`${styles.colorOption} ${
                    newNoteColor === color ? styles.colorOptionSelected : ''
                  }`}
                  style={{ backgroundColor: color }}
                  onClick={() => setNewNoteColor(color)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className={styles.modalFooter}>
          <button
            className={styles.cancelBtn}
            onClick={() => setShowNewNote(false)}
          >
            Отмена
          </button>
          <button
            className={styles.modalCreateBtn}
            onClick={handleCreateNote}
          >
            Создать
          </button>
        </div>
      </div>
    </div>
  )
}
