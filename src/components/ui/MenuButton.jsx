import { forwardRef } from 'react'
import { iconButtonClass } from './ThemeToggle.jsx'

const bar = 'block h-0.5 w-[18px] bg-current transition-transform duration-300 motion-reduce:transition-none'

const MenuButton = forwardRef(function MenuButton({ open, onClick, className = '' }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={`${iconButtonClass} content-center gap-1 ${className}`}
      aria-label={open ? 'Close menu' : 'Open menu'}
      aria-expanded={open}
      aria-controls="mobile-menu"
    >
      <span className={`${bar} ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
      <span className={`${bar} ${open ? 'opacity-0' : ''}`} />
      <span className={`${bar} ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
    </button>
  )
})

export default MenuButton
