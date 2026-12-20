import { MoonIcon, SunIcon } from './Icons.jsx'

export const iconButtonClass =
  'inline-grid h-10 w-10 place-items-center rounded-lg border-[1.5px] border-line bg-surface/60 text-ink transition-colors hover:border-ink'

export default function ThemeToggle({ dark, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={iconButtonClass}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}
