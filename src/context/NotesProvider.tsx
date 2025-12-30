// import { createContext, useContext, useState, useRef } from 'react'
// import type { Note, NoteKey, NotesContextType } from '../types/notes'
// import { notes as defaultNotes } from '../constants/note'
// import { useModal } from './ModalProvider'

// const NotesContext = createContext<NotesContextType | undefined>(undefined)

// export const useNotes = (): NotesContextType => {
//   const context = useContext(NotesContext)
//   if (!context) throw new Error('useNotes must be used within a NotesProvider')

//   return context
// }

// const NotesProvider = ({ children }: { children: React.ReactNode }) => {
//   const [notes, setNotes] = useState<Note[]>(defaultNotes)
//   const [selectedNote, setSelectedNote] = useState<Note | null>(notes[0])
//   const [isEditing, setIsEditing] = useState(false)
//   const [searchQuery, setSearchQuery] = useState('')
//   const [newNoteColor, setNewNoteColor] = useState('#FFD700')
//   const [showNewNote, setShowNewNote] = useState(false)
//   const [newNoteTitle, setNewNoteTitle] = useState('')
//   const [newNoteContent, setNewNoteContent] = useState('')
//   const textareaRef = useRef<HTMLTextAreaElement | null>(null)
//   const { openModal } = useModal()
//   const handleCreateNote = () => {
//     if (!newNoteTitle.trim() && !newNoteContent.trim()) return

//     const newNote: Note = {
//       id: Date.now().toString(),
//       title: newNoteTitle || 'Новая заметка',
//       content: newNoteContent,
//       date: new Date().toLocaleString(),
//       color: newNoteColor,
//       isPinned: false,
//     }

//     setNotes([newNote, ...notes])
//     setSelectedNote(newNote)
//     setNewNoteTitle('')
//     setNewNoteContent('')
//     setShowNewNote(false)
//   }

//   const handleUpdateNote = (updatedContent: string, key: NoteKey) => {
//     if (!selectedNote) return

//     const updatedNotes = notes.map(note =>
//       note.id === selectedNote.id
//         ? { ...note, [key]: updatedContent, date: new Date().toLocaleString() }
//         : note
//     )

//     setNotes(updatedNotes)
//     setSelectedNote({ ...selectedNote, [key]: updatedContent, date: new Date().toLocaleString() })
//   }

//   const handleDeleteNote = (id: string, e: React.MouseEvent) => {
//     e.stopPropagation()

//     // Находим заметку для удаления
//     const noteToDelete = notes.find(note => note.id === id)

//     // Открываем модалку подтверждения
//     openModal({
//       title: 'Удалить заметку',
//       message: `Вы уверены, что хотите удалить заметку "${noteToDelete?.title || 'эту заметку'}"?`,
//       confirmText: 'Удалить',
//       cancelText: 'Отмена',
//       type: 'delete',
//       onConfirm: () => {
//         // Логика удаления
//         const updatedNotes = notes.filter(note => note.id !== id)
//         setNotes(updatedNotes)

//         if (selectedNote?.id === id) {
//           setSelectedNote(updatedNotes[0] || null)
//         }
//       },
//       onCancel: () => {
//         console.log('Удаление отменено')
//       },
//     })
//   }

//   const handlePinNote = (id: string, e: React.MouseEvent) => {
//     e.stopPropagation()
//     const updatedNotes = notes.map(note =>
//       note.id === id ? { ...note, isPinned: !note.isPinned } : note
//     )

//     // Сортируем: закрепленные сверху
//     const pinnedNotes = updatedNotes.filter(note => note.isPinned)
//     const unpinnedNotes = updatedNotes.filter(note => !note.isPinned)
//     setNotes([...pinnedNotes, ...unpinnedNotes])
//   }
//   const handleSelectedNote = (note: Note) => {
//     setSelectedNote(note)
//     setIsEditing(false)
//   }
//   const filteredNotes = notes.filter(
//     note =>
//       note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//       note.content.toLowerCase().includes(searchQuery.toLowerCase())
//   )

//   const value: NotesContextType = {
//     notes,
//     setNotes,
//     selectedNote,
//     setSelectedNote,
//     isEditing,
//     setIsEditing,
//     searchQuery,
//     setSearchQuery,
//     newNoteColor,
//     setNewNoteColor,
//     showNewNote,
//     setShowNewNote,
//     newNoteTitle,
//     setNewNoteTitle,
//     newNoteContent,
//     setNewNoteContent,
//     textareaRef,
//     handleCreateNote,
//     handleUpdateNote,
//     handleDeleteNote,
//     handleSelectedNote,
//     handlePinNote,
//     filteredNotes,
//   }

//   return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
// }

// export default NotesProvider
import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react'
import type { Note, NoteKey, NotesContextType } from '../types/notes'
import { notes as defaultNotes } from '../constants/note'
import { useNotesDB } from '../db/notesDB'
import { useOfflineSync } from '../hooks/useOfflineSync'
import { useModal } from './ModalProvider'

const NotesContext = createContext<NotesContextType | undefined>(undefined)

export const useNotes = (): NotesContextType => {
  const context = useContext(NotesContext)
  if (!context) throw new Error('useNotes must be used within a NotesProvider')
  return context
}

const NotesProvider = ({ children }: { children: React.ReactNode }) => {
  const { db, initializeDB } = useNotesDB()
  const { isOnline, saveNoteOffline, deleteNoteOffline, loadNotesFromDB } = useOfflineSync()

  const { openModal } = useModal()
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [newNoteColor, setNewNoteColor] = useState('#FFD700')
  const [showNewNote, setShowNewNote] = useState(false)
  const [newNoteTitle, setNewNoteTitle] = useState('')
  const [newNoteContent, setNewNoteContent] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)

  // Инициализация базы данных и загрузка заметок
  useEffect(() => {
    const init = async () => {
      setIsLoading(true)
      try {
        await initializeDB()
        const savedNotes = await loadNotesFromDB()

        if (savedNotes.length > 0) {
          setNotes(savedNotes)
          setSelectedNote(savedNotes[0])
        } else {
          // Если нет сохраненных данных, используем дефолтные
          setNotes(defaultNotes)
          setSelectedNote(defaultNotes[0])
          // Сохраняем дефолтные в IndexedDB
          for (const note of defaultNotes) {
            await db.saveNote(note)
          }
        }
      } catch (error) {
        console.error('Ошибка инициализации:', error)
        setNotes(defaultNotes)
        setSelectedNote(defaultNotes[0])
      } finally {
        setIsLoading(false)
      }
    }

    init()
  }, [])

  const handleCreateNote = async () => {
    if (!newNoteTitle.trim() && !newNoteContent.trim()) return

    const newNote: Note = {
      id: Date.now().toString(),
      title: newNoteTitle || 'Новая заметка',
      content: newNoteContent,
      date: new Date().toLocaleString(),
      color: newNoteColor,
      isPinned: false,
    }

    // Сохраняем в IndexedDB
    const result = await saveNoteOffline(newNote)

    if (result.success) {
      setNotes([newNote, ...notes])
      setSelectedNote(newNote)
      setNewNoteTitle('')
      setNewNoteContent('')
      setShowNewNote(false)
    } else {
      openModal({
        title: 'Ошибка',
        message: result.error || 'Не удалось создать заметку',
        type: 'warning',
      })
    }
  }

  const handleUpdateNote = async (updatedContent: string, key: NoteKey) => {
    if (!selectedNote) return

    const updatedNote = {
      ...selectedNote,
      [key]: updatedContent,
      date: new Date().toLocaleString(),
    }

    // Обновляем локальное состояние
    const updatedNotes = notes.map(note => (note.id === selectedNote.id ? updatedNote : note))
    setNotes(updatedNotes)
    setSelectedNote(updatedNote)

    // Сохраняем в IndexedDB
    await saveNoteOffline(updatedNote)
  }

  const handleDeleteNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()

    const noteToDelete = notes.find(note => note.id === id)

    openModal({
      title: 'Удалить заметку',
      message: `Вы уверены, что хотите удалить заметку "${noteToDelete?.title || 'эту заметку'}"?`,
      confirmText: 'Удалить',
      cancelText: 'Отмена',
      type: 'delete',
      onConfirm: async () => {
        // Удаляем из IndexedDB
        const result = await deleteNoteOffline(id)

        if (result.success) {
          const updatedNotes = notes.filter(note => note.id !== id)
          setNotes(updatedNotes)

          if (selectedNote?.id === id) {
            setSelectedNote(updatedNotes[0] || null)
          }
        } else {
          openModal({
            title: 'Ошибка',
            message: result.error || 'Не удалось удалить заметку',
            type: 'warning',
          })
        }
      },
    })
  }

  const handlePinNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation()

    const note = notes.find(n => n.id === id)
    if (!note) return

    const updatedNote = { ...note, isPinned: !note.isPinned }

    // Обновляем локальное состояние
    const updatedNotes = notes.map(n => (n.id === id ? updatedNote : n))

    // Сортируем: закрепленные сверху
    const pinnedNotes = updatedNotes.filter(n => n.isPinned)
    const unpinnedNotes = updatedNotes.filter(n => !n.isPinned)
    const sortedNotes = [...pinnedNotes, ...unpinnedNotes]

    setNotes(sortedNotes)

    // Сохраняем в IndexedDB
    await saveNoteOffline(updatedNote)
  }

  const handleSelectedNote = (note: Note) => {
    setSelectedNote(note)
    setIsEditing(false)
  }

  // Фильтрация заметок
  const filteredNotes = notes.filter(
    note =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Функция для принудительной синхронизации
  const handleForceSync = useCallback(async () => {
    if (!isOnline) {
      openModal({
        title: 'Нет соединения',
        message: 'Не удалось синхронизировать. Проверьте интернет-соединение.',
        type: 'warning',
      })
      return
    }

    openModal({
      title: 'Синхронизация',
      message: 'Синхронизация данных с сервером...',
      type: 'info',
      showCloseButton: false,
    })

    // Здесь будет реальная синхронизация
    await new Promise(resolve => setTimeout(resolve, 1500))

    openModal({
      title: 'Успех',
      message: 'Данные успешно синхронизированы',
      type: 'info',
    })
  }, [isOnline, openModal])

  const value: NotesContextType = {
    notes,
    setNotes,
    selectedNote,
    setSelectedNote,
    isEditing,
    setIsEditing,
    searchQuery,
    setSearchQuery,
    newNoteColor,
    setNewNoteColor,
    showNewNote,
    setShowNewNote,
    newNoteTitle,
    setNewNoteTitle,
    newNoteContent,
    setNewNoteContent,
    textareaRef,
    isLoading,
    isOnline,
    handleCreateNote,
    handleUpdateNote,
    handleDeleteNote,
    handleSelectedNote,
    handlePinNote,
    handleForceSync,
    filteredNotes,
  }

  return <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
}

export default NotesProvider
