import { sampleColumns } from './sampleData';
import { KanbanColumn } from './KanbanColumn';

export function KanbanBoard() {
  return (
    <div className="grid min-w-max gap-4 md:grid-cols-2 xl:grid-cols-4">
      {sampleColumns.map((column) => (
        <KanbanColumn key={column.id} column={column} />
      ))}
    </div>
  );
}
