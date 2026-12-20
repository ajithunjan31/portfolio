import { useCallback, useEffect, useState } from 'react'

const QUERY = '(prefers-color-scheme: dark)'

function readStored() {
  try {
    const saved = localStorage.getItem('theme')
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch {
    return null
  }
}

/** Follows the system theme until the visitor picks one, then remembers it. */
export function useTheme() {
  const [choice, setChoice] = useState(readStored)
  const [systemDark, setSystemDark] = useState(() => window.matchMedia(QUERY).matches)

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const dark = choice ? choice === 'dark' : systemDark

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const toggle = useCallback(() => {
    const next = dark ? 'light' : 'dark'
    setChoice(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage unavailable */
    }
  }, [dark])

  return { dark, toggle }
}
