import type { Note } from '../types/notes'

export const notes: Note[] = [
  {
    id: '1',
    title: 'План на неделю',
    content: '1. Завершить проект\n2. Встреча с командой\n3. Изучить новые технологии',
    date: 'Сегодня, 10:30',
    color: '#FFD700',
    isPinned: true,
  },
  {
    id: '2',
    title: 'Идеи для путешествия',
    content: 'Посетить Японию весной\nПопробовать местную кухню\nФотографии сакуры',
    date: 'Вчера, 15:45',
    color: '#87CEEB',
    isPinned: false,
  },
  {
    id: '3',
    title: 'Рецепт пасты',
    content:
      'Ингредиенты:\n- Спагетти 400г\n- Помидоры 3 шт\n- Чеснок 2 зубчика\n- Базилик\n- Оливковое масло',
    date: '12 мая',
    color: '#98FB98',
    isPinned: true,
  },
  {
    id: '4',
    title: 'Книги для чтения',
    content:
      '1. "Atomic Habits" - James Clear\n2. "Deep Work" - Cal Newport\n3. "Thinking, Fast and Slow" - Daniel Kahneman',
    date: '10 мая',
    color: '#DDA0DD',
    isPinned: false,
  },
]
