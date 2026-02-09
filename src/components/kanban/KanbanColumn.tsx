import { KanbanCard } from './KanbanCard';
import type { KanbanColumn as KanbanColumnType } from './types';

type KanbanColumnProps = {
  column: KanbanColumnType;
};

export function KanbanColumn({ column }: KanbanColumnProps) {
  return (
    <section className="rounded-xl bg-neutral-50 p-3 dark:bg-neutral-900/60">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="font-medium">{column.title}</h2>
        <span className="rounded-full bg-neutral-200 px-2 py-0.5 text-xs dark:bg-neutral-700">{column.cards.length}</span>
      </div>
      <div className="space-y-3">
        {column.cards.map((card) => (
          <KanbanCard key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}
