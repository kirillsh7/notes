import styles from './Sidebar.module.css'
import { useNotes } from '../../../context/NotesProvider'
import { SearchBox } from '../SearchBox/SearchBox'
import { ListItem } from '../ListItem/ListItem'

export const Sidebar = () => {
  const { notes, setShowNewNote } = useNotes()
  return (
    <div className={`${styles.sidebar} ${styles.scrollable}`}>
      <div className={styles.sidebarHeader}>
        <div className={styles.sidebarTitle}>
          <span className={styles.notesIcon}>📝</span>
          <h2>Заметки</h2>
        </div>
        <div className={styles.sidebarActions}>
          <button
            className={styles.newNoteBtn}
            onClick={() => {
              setShowNewNote(prev => !prev)
            }}
            title='Добавить заметку'
          >
            +
          </button>
        </div>
      </div>

      <SearchBox />
      <ListItem />

      <div className={styles.sidebarFooter}>
        <div className={styles.notesCount}>{notes.length} заметок</div>
      </div>
    </div>
  )
}
