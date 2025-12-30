export interface Note {
  id: string
  title: string
  content: string
  date: string
  color: string
  isPinned: boolean
}

export type NoteKey = keyof Note

export interface NotesContextType {
  notes: Note[]
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>
  selectedNote: Note | null
  setSelectedNote: React.Dispatch<React.SetStateAction<Note | null>>
  isEditing: boolean
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>
  searchQuery: string
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>
  newNoteColor: string
  setNewNoteColor: React.Dispatch<React.SetStateAction<string>>
  showNewNote: boolean
  setShowNewNote: React.Dispatch<React.SetStateAction<boolean>>
  newNoteTitle: string
  setNewNoteTitle: React.Dispatch<React.SetStateAction<string>>
  newNoteContent: string
  setNewNoteContent: React.Dispatch<React.SetStateAction<string>>
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  handleCreateNote: () => void
  handleUpdateNote: (updatedContent: string, key: NoteKey) => void
  handleDeleteNote: (id: string, e: React.MouseEvent) => void
  handleSelectedNote: (note: Note) => void
  handlePinNote: (id: string, e: React.MouseEvent) => void
  filteredNotes: Note[]
  isLoading: boolean
  isOnline: boolean
  handleForceSync: () => void
}
