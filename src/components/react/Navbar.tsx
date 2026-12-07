import { SparkleIcon } from "lucide-react"
import type { FC } from "react"
import { Link } from "@tanstack/react-router"

import { UserButton } from "./UserButton"

const Navbar: FC = () => {
  return (
    <nav className="h-16 md:h-20 sticky top-0 bg-background/80 backdrop-blur-md z-50 border-b border-border/40">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 container max-w-6xl mx-auto h-full px-4">
        {/* Logo Section */}
        <div className="flex items-center gap-3 md:gap-4">
          <Link
            to="/"
            className="group text-xl md:text-2xl font-medium tracking-tight inline-flex items-center select-none transition-colors"
          >
            <span className="transition-all duration-300 group-hover:text-primary">
              horapat
            </span>
            <SparkleIcon fill="currentColor" size={24} className="ml-1 text-primary transition-all duration-500 ease-out group-hover:scale-135 group-hover:rotate-180" />
          </Link>
        </div>

        <Link
          to="/seven-number"
          className="text-sm font-medium transition-colors hover:text-primary"
          inactiveProps={{ className: "text-muted-foreground" }}
          activeProps={{ className: "text-primary underline underline-offset-8 decoration-2" }}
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
