import { Sidebar } from '../Sidebar/Sidebar'
import { WorkSpace } from '../WorkSpace/WorkSpace'
import { NewNoteModal } from '../NewNoteModal/NewNoteModal'
import { useNotes } from '../../../context/NotesProvider'
import styles from './Notes.module.css'

export const Notes = () => {
  const { showNewNote } = useNotes()
  return (
    <div className={styles.container}>
      <Sidebar />
      <WorkSpace />
      {showNewNote && <NewNoteModal />}
    </div>
  )
}
