import { EighthNote } from 'app/components/music'

function ArrowIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.07102 11.3494L0.963068 10.2415L9.2017 1.98864H2.83807L2.85227 0.454545H11.8438V9.46023H10.2955L10.3097 3.09659L2.07102 11.3494Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="mb-16">
      <ul className="font-sm mt-8 flex flex-row flex-wrap gap-x-5 text-stone-600 md:gap-x-4 dark:text-stone-300">
        <li>
          <a
            className="flex min-h-11 sm:min-h-0 items-center transition-all hover:text-stone-800 dark:hover:text-stone-100"
            rel="noopener noreferrer"
            target="_blank"
            href="mailto:giabaobui@baobuild.dev"
          >
            <ArrowIcon />
            <p className="ml-2 sm:h-7">email</p>
          </a>
        </li>
        <li>
          <a
            className="flex min-h-11 sm:min-h-0 items-center transition-all hover:text-stone-800 dark:hover:text-stone-100"
            rel="noopener noreferrer"
            target="_blank"
            href="https://github.com/giabaobui-nedy"
          >
            <ArrowIcon />
            <p className="ml-2 sm:h-7">github</p>
          </a>
        </li>
        <li>
          <a
            className="flex min-h-11 sm:min-h-0 items-center transition-all hover:text-stone-800 dark:hover:text-stone-100"
            rel="noopener noreferrer"
            target="_blank"
            href="https://linkedin.com/in/gia-bao-bui-227476227/"
          >
            <ArrowIcon />
            <p className="ml-2 sm:h-7">linkedin</p>
          </a>
        </li>
        <li>
          <a
            className="flex min-h-11 sm:min-h-0 items-center transition-all hover:text-stone-800 dark:hover:text-stone-100"
            rel="noopener noreferrer"
            target="_blank"
            href="/rss"
          >
            <ArrowIcon />
            <p className="ml-2 sm:h-7">rss</p>
          </a>
        </li>
      </ul>
      <p className="mt-8 text-stone-600 dark:text-stone-300 flex items-center gap-1.5">
        © {new Date().getFullYear()} Gia Bao Bui
        <EighthNote className="w-2.5 h-auto text-accent/50" />
      </p>
    </footer>
  )
}
