import { Link } from "@tanstack/react-router";
import type { FC } from "react";
import ToggleTheme from "./ToggleTheme";
import { RiExternalLinkLine, RiSparklingFill } from "@remixicon/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu"
import { UserButton } from "./UserButton";

const navLinks = [
  {
    label: "ดูดวง",
    subpage: [
      { to: "/tarot", label: "ไพ่ยิปซี" },
      { to: "/seven-number", label: "เลขเจ็ดตัวเก้าฐาน" },
    ]
  },
  {
    label: "เอกสาร",
    to: "/docs",
    external: false
  }
];

const Navbar: FC = () => {

  return (
    <nav className="h-16 md:h-20 sticky top-0 bg-background/80 backdrop-blur-md z-50 border-b border-border/40">
      <div className="flex justify-between items-center container max-w-6xl mx-auto h-full px-4">
        <div className="flex items-center gap-3 md:gap-4">
          <a
            href="https://phatsanphon.com"
            className="hidden relative select-none text-xl md:text-2xl font-bold tracking-tight group overflow-hidden md:flex flex-col h-[1.4em]"
          >
            <span className="transition-transform duration-300 ease-in-out group-hover:-translate-y-full text-transparent bg-clip-text bg-linear-to-r from-foreground to-teal-400">
              Phatsanphon.
            </span>
            <span className="absolute top-full transition-transform duration-300 ease-in-out group-hover:-translate-y-full text-transparent bg-clip-text bg-linear-to-r from-foreground to-teal-400">
              ภัทร์สรรพ์พร.
            </span>
          </a>

          <span className="hidden md:block text-xl md:text-2xl font-light text-muted-foreground/30 select-none">/</span>

          <Link
            to="/"
            className="group text-xl md:text-2xl markdown-font font-medium tracking-tight inline-flex items-center select-none transition-colors"
          >
            <span className="transition-all duration-300 group-hover:text-primary dark:group-hover:text-teal-300">
              โหรา
            </span>
            <RiSparklingFill className="ml-1 text-yellow-400 transition-all duration-500 ease-out group-hover:scale-135 group-hover:rotate-180" />
          </Link>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop Navigation */}
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {navLinks.map((link, index) => (
                <NavigationMenuItem tabIndex={index} key={index}>
                  {link.external ? (
                    <NavigationMenuLink asChild>
                      <a href={link.to} target="_blank" className={navigationMenuTriggerStyle()}>
                        {link.label} <RiExternalLinkLine className="ml-1 size-4" />
                      </a>
                    </NavigationMenuLink>
                  ) : link.subpage ? (
                    <>
                      <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[150px] gap-1">
                          {link.subpage.map((subpage) => (
                            <li key={subpage.to}>
                              <NavigationMenuLink asChild>
                                <Link to={subpage.to} className="block w-full">
                                  {subpage.label}
                                </Link>
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <NavigationMenuLink asChild>
                      <Link to={link.to!} className={navigationMenuTriggerStyle()}>
                        {link.label}
                      </Link>
                    </NavigationMenuLink>
                  )}
                </NavigationMenuItem>
              ))}

            </NavigationMenuList>
          </NavigationMenu>
          
          <ToggleTheme />

          <UserButton />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
