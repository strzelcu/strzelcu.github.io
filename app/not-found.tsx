import Link from '@/components/Link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4 pt-6 md:mt-24 md:flex-row md:items-center md:justify-center md:gap-6 md:pt-0">
      <h1 className="text-6xl leading-tight font-extrabold tracking-tight text-gray-900 md:border-r-2 md:pr-6 md:text-8xl dark:text-gray-100">
        404
      </h1>
      <div className="max-w-md space-y-4">
        <p className="text-xl leading-normal font-bold md:text-2xl">
          Ups, nie udało się znaleźć tej strony.
        </p>
        <details className="group text-sm">
          <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-4 py-2 font-semibold text-amber-950 shadow-xs transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100 dark:hover:bg-amber-900 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true">🚪</span>
            Zajrzyj za stodołę
            <span aria-hidden="true" className="group-open:rotate-180">
              ▾
            </span>
          </summary>
          <p className="mt-3 rounded-lg bg-amber-50 px-4 py-3 leading-relaxed text-amber-950 dark:bg-amber-950/60 dark:text-amber-100">
            <span aria-hidden="true">🐔</span> Kura zrobiła debugowanie. Wygrzebała trzy robaki, ale
            strony nie znalazła.
          </p>
        </details>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-lg border border-transparent bg-blue-600 px-4 py-2 text-sm leading-5 font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:hover:bg-blue-500"
        >
          Wróć na stronę główną
        </Link>
      </div>
    </div>
  )
}
