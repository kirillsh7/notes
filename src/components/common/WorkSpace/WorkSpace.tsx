import styles from './WorkSpace.module.css'
import { useNotes } from '../../../context/NotesProvider'
import { MarkdownRenderer } from '../MarkdownRenderer/MarkdownRenderer'

export const WorkSpace = () => {
  const {
    selectedNote,
    handleUpdateNote,
    isEditing,
    setIsEditing,
    textareaRef,
    setShowNewNote,
    handleDeleteNote,
  } = useNotes()

  return (
    <div className={styles.editor}>
      {selectedNote ? (
        <>
          <div className={styles.editorHeader}>
            {isEditing ? (
              <input
                type='text'
                className={styles.editorTitleInput}
                value={selectedNote.title}
                onChange={e => handleUpdateNote(e.target.value, 'title')}
                autoFocus
              />
            ) : (
              <h2 className={styles.editorTitle}>{selectedNote.title}</h2>
            )}
            <div className={styles.editorActions}>
              {/* Кнопка редактировать/сохранить */}
              <button
                className={styles.editToggleBtn}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Сохранить' : 'Редактировать'}
              </button>

              {/* Кнопка удалить */}
              <button
                className={styles.deleteBtn}
                onClick={event => handleDeleteNote(selectedNote.id, event)}
                title='Удалить заметку'
              >
                Удалить
              </button>
            </div>
          </div>
          <div className={`${styles.editorContent} ${styles.scrollable}`}>
            {isEditing ? (
              <textarea
                ref={textareaRef}
                className={styles.noteTextarea}
                value={selectedNote.content}
                onChange={e => handleUpdateNote(e.target.value, 'content')}
                placeholder='Начните печатать... Можно использовать Markdown разметку!'
                autoFocus
              />
            ) : (
              <MarkdownRenderer content={selectedNote.content} />
            )}
          </div>

          <div className={styles.editorFooter}>
            <div className={styles.noteInfo}>
              <span
                className={styles.noteColor}
                style={{ backgroundColor: selectedNote.color }}
              />
              <span className={styles.noteDateDisplay}>{selectedNote.date}</span>
            </div>
            <div className={styles.markdownHint}>✏️ Поддерживается Markdown разметка</div>
          </div>
        </>
      ) : (
        <div className={styles.noNotesSelected}>
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📝</span>
            <h3>Выберите заметку</h3>
            <p>Или создайте новую</p>
            <button
              className={styles.createNoteBtn}
              onClick={() => setShowNewNote(true)}
            >
              Создать заметку
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
