const accounts = [
  { platform: 'Instagram', status: 'Подключен', accountHandle: '@content.team', actionLabel: 'Переподключить API' },
  { platform: 'Telegram', status: 'Не подключен', accountHandle: 'Требуется токен бота', actionLabel: 'Подключить API' },
  { platform: 'VKontakte', status: 'Не подключен', accountHandle: 'Требуется токен группы', actionLabel: 'Подключить API' },
];

export function SocialAccountsPanel() {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
      <h2 className="text-base font-semibold">Подключение соцсетей по API</h2>
      <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">Подключите Instagram, Telegram и VKontakte для прямой публикации.</p>
      <div className="space-y-3">
        {accounts.map((account) => (
          <article key={account.platform} className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-700 dark:bg-neutral-800/70 sm:flex-row sm:items-center sm:justify-between">
            <div><h3 className="font-medium">{account.platform}</h3><p className="text-xs text-neutral-500 dark:text-neutral-400">{account.accountHandle}</p></div>
            <button className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium">{account.actionLabel}</button>
          </article>
        ))}
      </div>
    </section>
  );
}
