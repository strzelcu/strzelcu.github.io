import Image from '@/components/Image'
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
        <details className="group">
          <summary className="block w-72 max-w-full cursor-pointer list-none rounded-lg ring-1 ring-gray-900/10 hover:ring-2 hover:ring-fuchsia-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fuchsia-600 dark:ring-white/20 dark:hover:ring-fuchsia-400 [&::-webkit-details-marker]:hidden">
            <span className="sr-only">Otwórz lub zamknij stodołę</span>
            <span className="relative block aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/static/images/404-barn.webp"
                alt=""
                width={576}
                height={864}
                unoptimized
                className="absolute inset-x-0 top-0 h-auto w-full group-open:top-auto group-open:bottom-0"
              />
            </span>
          </summary>
          <p className="sr-only">
            W środku krowa w różowych okularach gra na gramofonach pod kulą dyskotekową.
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
