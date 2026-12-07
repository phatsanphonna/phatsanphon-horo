import type { FC } from "react"
import { Link } from "@tanstack/react-router"
import { RiSparklingFill } from "@remixicon/react"
import { UserButton } from "./UserButton"

const Navbar: FC = () => {
  return (
    <nav className="h-16 md:h-20 sticky top-0 bg-background/80 backdrop-blur-md z-50 border-b border-border/40">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 container max-w-6xl mx-auto h-full px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="https://phatsanphon.com"
            className="hidden relative select-none text-xl md:text-2xl font-bold tracking-tight group overflow-hidden md:flex flex-col h-[1.4em]"
          >
            <span className="transition-transform duration-300 ease-in-out group-hover:-translate-y-full text-transparent bg-clip-text bg-linear-to-r from-foreground to-primary">
              Phatsanphon.
            </span>
            <span className="absolute top-full transition-transform duration-300 ease-in-out group-hover:-translate-y-full text-transparent bg-clip-text bg-linear-to-r from-foreground to-primary">
              ภัทร์สรรพ์พร.
            </span>
          </a>

          <span className="hidden md:block text-xl md:text-2xl font-light text-muted-foreground/30 select-none">/</span>

          <Link
            to="/"
            className="group text-xl md:text-2xl font-medium tracking-tight inline-flex items-center select-none transition-colors"
          >
            <span className="transition-all duration-300 group-hover:text-primary">
              โหรา
            </span>
            <RiSparklingFill className="ml-1 text-primary transition-all duration-500 ease-out group-hover:scale-135 group-hover:rotate-180" />
          </Link>
        </div>

        <Link
          to="/seven-number"
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          activeProps={{ className: "text-primary" }}
        >
          เลขเจ็ดตัว
        </Link>

        <div className="justify-self-end">
          <UserButton />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
