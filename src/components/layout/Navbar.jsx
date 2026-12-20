import { useEffect, useRef, useState } from 'react'
import { navigation, profile } from '../../data/index.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import { useScrolled } from '../../hooks/useScrolled.js'
import MenuButton from '../ui/MenuButton.jsx'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const SECTION_IDS = navigation.map((item) => item.id)

export default function Navbar({ dark, onToggleTheme }) {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(SECTION_IDS)
  const headerRef = useRef(null)
  const burgerRef = useRef(null)

  // Close the mobile menu on Escape or when clicking outside the navbar.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('click', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('click', onClick)
    }
  }, [open])

  const glass = scrolled
    ? 'border-line/70 bg-paper/70 shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_8px_30px_-12px_rgb(0_0_0/0.3)]'
    : 'border-transparent bg-paper/30 shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]'

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top)] backdrop-blur-xl backdrop-saturate-150 transition-[background-color,box-shadow,border-color] duration-300 ${glass}`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a href="#top" className="font-head text-xl font-extrabold">
          {profile.name}
        </a>

        <div className="flex items-center gap-3">
          <nav aria-label="Sections" className="mr-2 hidden items-center gap-6 md:flex">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`font-medium underline-offset-8 transition-colors hover:text-ink ${
                  active === item.id ? 'text-ink underline decoration-accent decoration-2' : 'text-muted'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle dark={dark} onToggle={onToggleTheme} />
          <MenuButton ref={burgerRef} open={open} onClick={() => setOpen((o) => !o)} className="md:hidden" />
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Sections"
          className="flex animate-menu-in flex-col border-t border-line/60 px-4 py-2 md:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-md px-3 py-3 font-medium hover:bg-surface/60 ${
                active === item.id ? 'text-ink' : 'text-muted'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
