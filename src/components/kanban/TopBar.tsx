export function TopBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 px-4 py-4 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/95 sm:px-6">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="mr-auto text-xl font-semibold">Контент-календарь</h1>
        <label className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"><span>Исполнитель</span><select className="bg-transparent text-sm outline-none"><option>Все</option></select></label>
        <label className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800"><span>Тег</span><select className="bg-transparent text-sm outline-none"><option>Все</option></select></label>
        <input type="text" value="01 апр - 30 апр" className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800" readOnly />
        <button className="rounded-lg border border-neutral-200 p-2 hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800" aria-label="Уведомления">🔔</button>
      </div>
    </header>
  );
}
