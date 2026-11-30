import Monogram from "./Monogram";
import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/profileData";

const link =
  "rounded-lg px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-sky-500 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-zinc-50/85 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/85">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between px-4"
      >
        <a href="#profile" className="flex items-center gap-2.5" aria-label={`${profile.name}, home`}>
          <Monogram />
          <span className="hidden text-sm font-semibold tracking-tight sm:inline">{profile.name}</span>
        </a>
        <div className="flex items-center gap-1">
          <a href="#profile" className={link}>
            Profile
          </a>
          <a href="#contact" className={link}>
            Contact
          </a>
          <div className="ml-2">
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  );
}
