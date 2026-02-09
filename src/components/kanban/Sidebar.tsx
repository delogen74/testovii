export function Sidebar() {
  return (
    <aside className="w-64 shrink-0 border-r border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <nav className="space-y-2 text-sm">
        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800">Панель</a>
        <a href="#" className="block rounded-lg bg-pink-50 px-3 py-2 font-medium text-pink-500 dark:bg-pink-500/10">Посты</a>
        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800">Команда</a>
        <a href="#" className="block rounded-lg px-3 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800">Отчеты</a>
      </nav>
    </aside>
  );
}
