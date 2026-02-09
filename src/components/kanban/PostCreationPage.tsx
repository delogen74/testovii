export function PostCreationPage() {
  return (
    <section className="grid gap-4 xl:grid-cols-3">
      <form className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900 xl:col-span-2">
        <h2 className="text-base font-semibold">Создание поста</h2>
        <input className="w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800" placeholder="Заголовок поста" />
        <textarea className="h-28 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800" placeholder="Текст поста" />
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Аккаунт
            <select className="mt-1 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800">
              <option>Instagram @content.team</option>
              <option>Telegram @contentbot</option>
              <option>VKontakte /brand-group</option>
            </select>
          </label>
          <label className="text-sm">Слот в календаре
            <input type="datetime-local" className="mt-1 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800" />
          </label>
        </div>
        <label className="text-sm">Медиафайлы (до 10)
          <input type="file" multiple className="mt-1 w-full rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-2 text-sm dark:border-neutral-700 dark:bg-neutral-800" />
        </label>
        <button type="button" className="rounded-lg bg-pink-500 px-4 py-2 text-sm font-medium text-white">Отправить на проверку</button>
      </form>

      <article className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-3 font-semibold">Согласование</h3>
        <ol className="space-y-2 text-sm">
          <li className="rounded-lg bg-neutral-100 p-2 dark:bg-neutral-800">1. Черновик создан</li>
          <li className="rounded-lg bg-pink-100 p-2 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300">2. На проверке</li>
          <li className="rounded-lg bg-emerald-100 p-2 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">3. Одобрено директором</li>
          <li className="rounded-lg bg-indigo-100 p-2 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300">4. Отправлено по API</li>
        </ol>
      </article>
    </section>
  );
}
