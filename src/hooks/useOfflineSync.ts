import { useState, useEffect, useCallback } from 'react'
import { db } from '../db/notesDB'
import type { Note } from '../types/notes'

export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [isSyncing, setIsSyncing] = useState(false)
  const [lastSync, setLastSync] = useState<Date | null>(null)
  const [syncError, setSyncError] = useState<string | null>(null)

  // Отслеживаем онлайн/оффлайн статус
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true)
      // При подключении к сети пытаемся синхронизировать
      if (window.localStorage.getItem('hasPendingChanges') === 'true') {
        syncWithServer()
      }
    }

    const handleOffline = () => {
      setIsOnline(false)
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Функция синхронизации с сервером (заглушка)
  const syncWithServer = useCallback(async () => {
    if (!isOnline || isSyncing) return

    setIsSyncing(true)
    setSyncError(null)

    try {
      // Здесь будет реальная синхронизация с API
      // Пока просто имитируем
      await new Promise(resolve => setTimeout(resolve, 1000))

      console.log('Данные синхронизированы с сервером')
      setLastSync(new Date())
      window.localStorage.removeItem('hasPendingChanges')
    } catch (error) {
      console.error('Ошибка синхронизации:', error)
      setSyncError('Не удалось синхронизировать данные')
      // Помечаем что есть несинхронизированные изменения
      window.localStorage.setItem('hasPendingChanges', 'true')
    } finally {
      setIsSyncing(false)
    }
  }, [isOnline, isSyncing])

  // Функция для сохранения заметки с оффлайн поддержкой
  const saveNoteOffline = useCallback(
    async (note: Note) => {
      try {
        // Сохраняем в IndexedDB
        await db.saveNote(note)

        // Помечаем что есть изменения для синхронизации
        if (isOnline) {
          await syncWithServer()
        } else {
          window.localStorage.setItem('hasPendingChanges', 'true')
        }

        return { success: true }
      } catch (error) {
        console.error('Ошибка сохранения заметки:', error)
        return { success: false, error: 'Не удалось сохранить заметку' }
      }
    },
    [isOnline, syncWithServer]
  )

  // Функция для удаления заметки
  const deleteNoteOffline = useCallback(
    async (id: string) => {
      try {
        await db.deleteNote(id)

        if (isOnline) {
          await syncWithServer()
        } else {
          window.localStorage.setItem('hasPendingChanges', 'true')
        }

        return { success: true }
      } catch (error) {
        console.error('Ошибка удаления заметки:', error)
        return { success: false, error: 'Не удалось удалить заметку' }
      }
    },
    [isOnline, syncWithServer]
  )

  // Загрузка всех заметок из IndexedDB
  const loadNotesFromDB = useCallback(async () => {
    try {
      return await db.getAllNotes()
    } catch (error) {
      console.error('Ошибка загрузки заметок:', error)
      return []
    }
  }, [])

  return {
    isOnline,
    isSyncing,
    lastSync,
    syncError,
    syncWithServer,
    saveNoteOffline,
    deleteNoteOffline,
    loadNotesFromDB,
  }
}
