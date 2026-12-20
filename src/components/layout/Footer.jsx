import { profile } from '../../data/index.js'

export default function Footer() {
  return (
    <footer className="py-8 text-sm text-muted">
      © {new Date().getFullYear()} {profile.name}.
    </footer>
  )
}
