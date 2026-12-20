# Portfolio (React + Vite + Tailwind CSS)

    npm install
    npm run dev      # start the dev server
    npm run build    # production build in dist/

Your content lives in `src/data/`. Colours are CSS variables in `src/index.css`
(light and dark) and are mapped to Tailwind colour names in `tailwind.config.js`.

    src/
      components/
        layout/    Navbar (fixed, glass effect), Footer
        sections/  Hero, Projects, Skills, Experience, Contact
        ui/        Button, Section, Reveal (scroll animation), ThemeToggle, MenuButton, Icons
      hooks/       useTheme, useScrolled, useActiveSection
      data/        profile, navigation, projects, skills, experience
