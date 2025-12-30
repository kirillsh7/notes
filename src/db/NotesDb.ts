import { Dexie } from 'dexie'
import type { Note } from '../types/notes'

class NotesDatabase extends Dexie {
  notes!: Dexie.Table<Note, string> // id - string

  constructor() {
    super('NotesDatabase')

    this.version(1).stores({
      notes: 'id, title, date, isPinned', // индексы для быстрого поиска
    })
  }

  // Получить все заметки
  async getAllNotes(): Promise<Note[]> {
    return await this.notes.toArray()
  }

  // Получить заметку по ID
  async getNote(id: string): Promise<Note | undefined> {
    return await this.notes.get(id)
  }

  // Сохранить заметку (создать или обновить)
  async saveNote(note: Note): Promise<void> {
    await this.notes.put(note)
  }

  // Удалить заметку
  async deleteNote(id: string): Promise<void> {
    await this.notes.delete(id)
  }

  // Поиск заметок
  async searchNotes(query: string): Promise<Note[]> {
    const lowerQuery = query.toLowerCase()
    return await this.notes
      .filter(
        note =>
          note.title.toLowerCase().includes(lowerQuery) ||
          note.content.toLowerCase().includes(lowerQuery)
      )
      .toArray()
  }

  // Получить закрепленные заметки
  async getPinnedNotes(): Promise<Note[]> {
    return await this.notes.where('isPinned').equals(true).toArray()
  }

  // Синхронизировать с сервером (заглушка для будущего)
  async syncWithServer(): Promise<void> {
    // Здесь будет логика синхронизации с бэкендом
    console.log('Синхронизация с сервером...')
  }
}

// Создаем singleton экземпляр базы данных
export const db = new NotesDatabase()

// Хук для использования базы данных в React
export const useNotesDB = () => {
  const initializeDB = async () => {
    try {
      await db.open()
      console.log('База данных инициализирована')
      return true
    } catch (error) {
      console.error('Ошибка инициализации базы данных:', error)
      return false
    }
  }

  const checkDBStatus = () => {
    return db.isOpen()
  }

  return {
    db,
    initializeDB,
    checkDBStatus,
  }
}
