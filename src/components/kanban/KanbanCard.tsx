import type { KanbanCard as KanbanCardType } from './types';

type KanbanCardProps = {
  card: KanbanCardType;
};

export function KanbanCard({ card }: KanbanCardProps) {
  return (
    <article className="cursor-grab rounded-xl border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-700 dark:bg-neutral-800" draggable>
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium">{card.title}</h3>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${card.statusClassName}`}>{card.statusLabel}</span>
      </div>
      <div className="mb-3 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
        <span>Due {card.dueDate}</span>
        <img className="h-7 w-7 rounded-full" src={card.assigneeAvatar} alt={`${card.assigneeName} avatar`} />
      </div>
      <div className="flex gap-3 text-xs text-neutral-500 dark:text-neutral-400">
        <span>💬 {card.comments}</span>
        <span>📎 {card.attachments}</span>
      </div>
    </article>
  );
}
