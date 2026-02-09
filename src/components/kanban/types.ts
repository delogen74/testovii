export type ColumnId = 'idea' | 'inProgress' | 'review' | 'readyToPublish';

export type KanbanCard = {
  id: string;
  title: string;
  assigneeName: string;
  assigneeAvatar: string;
  dueDate: string;
  statusLabel: string;
  statusClassName: string;
  comments: number;
  attachments: number;
};

export type KanbanColumn = {
  id: ColumnId;
  title: string;
  cards: KanbanCard[];
};
