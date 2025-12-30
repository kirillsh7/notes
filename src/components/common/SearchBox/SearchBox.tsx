import styles from './SearchBox.module.css'
import { useNotes } from '../../../context/NotesProvider'

export const SearchBox = () => {
  const { searchQuery, setSearchQuery } = useNotes()

  return (
    <div className={styles.searchBox}>
      <input
        type='text'
        placeholder='Поиск заметок'
        value={searchQuery}
        onChange={event => setSearchQuery(event.target.value)}
        className={styles.searchInput}
      />
    </div>
  )
}
