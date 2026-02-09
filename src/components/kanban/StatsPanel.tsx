const stats = [
  { label: 'Публикаций за неделю', value: '18', trend: '+12%' },
  { label: 'Средний ER', value: '5.8%', trend: '+0.9%' },
  { label: 'Запланированных постов', value: '27', trend: '+4' },
  { label: 'Бэклог на проверке', value: '6', trend: '-2' },
];

export function StatsPanel() {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <h2 className="text-base font-semibold">Статистика</h2>
      <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">Снимок ключевых метрик контент-команды.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {stats.map((item) => (
          <article key={item.label} className="rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-800/70">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">{item.label}</p>
            <p className="mt-1 text-xl font-semibold">{item.value}</p>
            <p className="text-xs text-pink-500">{item.trend}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
