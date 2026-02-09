import type { KanbanColumn } from './types';

export const sampleColumns: KanbanColumn[] = [
  {
    id: 'idea',
    title: 'Идеи',
    cards: [
      {
        id: 'c1',
        title: 'Тизер весенней кампании',
        assigneeName: 'Mina',
        assigneeAvatar: 'https://i.pravatar.cc/40?img=12',
        dueDate: 'Apr 08',
        statusLabel: 'Идеи',
        statusClassName: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
        comments: 3,
        attachments: 1,
      },
    ],
  },
  {
    id: 'inProgress',
    title: 'В работе',
    cards: [
      {
        id: 'c2',
        title: 'Текст для карусели',
        assigneeName: 'Alex',
        assigneeAvatar: 'https://i.pravatar.cc/40?img=47',
        dueDate: 'Apr 06',
        statusLabel: 'Writing',
        statusClassName: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
        comments: 7,
        attachments: 2,
      },
    ],
  },
  {
    id: 'review',
    title: 'Проверка',
    cards: [
      {
        id: 'c3',
        title: 'Рассылка об обновлении',
        assigneeName: 'Jules',
        assigneeAvatar: 'https://i.pravatar.cc/40?img=24',
        dueDate: 'Apr 05',
        statusLabel: 'Проверка',
        statusClassName: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-500/20 dark:text-cyan-300',
        comments: 4,
        attachments: 3,
      },
    ],
  },
  {
    id: 'readyToPublish',
    title: 'Готово к публикации',
    cards: [
      {
        id: 'c4',
        title: 'Анонс запуска в апреле',
        assigneeName: 'Nora',
        assigneeAvatar: 'https://i.pravatar.cc/40?img=66',
        dueDate: 'Apr 03',
        statusLabel: 'Approved',
        statusClassName: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
        comments: 9,
        attachments: 5,
      },
    ],
  },
];
