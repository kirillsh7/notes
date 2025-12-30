import { useNotes } from '../../../context/NotesProvider'
import styles from './ListItem.module.css'

export const ListItem = () => {
  const { filteredNotes, handlePinNote, selectedNote, handleSelectedNote } = useNotes()

  return (
    <div className={`${styles.notesList} ${styles.scrollable}`}>
      {filteredNotes.map(note => (
        <div
          key={note.id}
          className={`${styles.notePreview} ${
            selectedNote?.id === note.id ? styles.notePreviewSelected : ''
          }`}
          onClick={() => handleSelectedNote(note)}
          style={{ borderLeftColor: note.color }}
        >
          <div className={styles.notePreviewHeader}>
            <div className={styles.noteTitleRow}>
              <span className={styles.notePreviewTitle}>{note.title}</span>
              {note.isPinned && <span className={styles.pinIcon}>📌</span>}
            </div>
            <div className={styles.noteActions}>
              <button
                className={`${styles.actionBtn} ${styles.pinBtn}`}
                onClick={event => handlePinNote(note.id, event)}
                title={note.isPinned ? 'Открепить' : 'Закрепить'}
              >
                {note.isPinned ? '📌' : '📍'}
              </button>
            </div>
          </div>
          <div className={styles.notePreviewContent}>
            {note.content.split('\n')[0].slice(0, 60)}
            {note.content.length > 60 ? '...' : ''}
          </div>
          <div className={styles.noteDate}>{note.date}</div>
        </div>
      ))}
    </div>
  )
}
