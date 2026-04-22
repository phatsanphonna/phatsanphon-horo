import { Link } from "@tanstack/react-router";
import type { FC } from "react";
import ToggleTheme from "./ToggleTheme";
import { RiExternalLinkLine, RiSparklingFill, RiMenuLine } from "@remixicon/react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "../ui/sheet"
import { Button } from "../ui/button"
import { UserButton } from "./UserButton";

const navLinks = [
  {
    label: "ดูดวง",
    subpage: [
      { to: "/tarot", label: "ไพ่ยิปซี" },
      { to: "/seven-number", label: "เลขเจ็ดตัวเก้าฐาน" },
      { to: "/relationship-compatibility", label: "ดวงสมพงษ์" },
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
        {/* Logo Section */}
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

        {/* Navigation & Actions */}
        <div className="flex items-center gap-2">

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center">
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
          </div>

          {/* Action Buttons */}
          <ToggleTheme />
          <UserButton />

          {/* Mobile Menu (Sheet) */}
          <div className="flex md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <RiMenuLine className="size-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader className="mb-6">
                  <SheetTitle className="text-left font-bold tracking-tight text-xl">เมนู</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 px-6 pb-6 overflow-y-auto">
                  {navLinks.map((link, index) => (
                    <div key={index} className="flex flex-col gap-2">
                      {link.subpage ? (
                        <>
                          <h4 className="font-semibold text-base">{link.label}</h4>
                          <div className="flex flex-col gap-2 pl-4 border-l-2 border-muted">
                            {link.subpage.map((subpage) => (
                              <SheetClose asChild key={subpage.to}>
                                <Link
                                  to={subpage.to}
                                  className="text-muted-foreground hover:text-foreground py-1 text-sm transition-colors"
                                >
                                  {subpage.label}
                                </Link>
                              </SheetClose>
                            ))}
                          </div>
                        </>
                      ) : link.external ? (
                        <SheetClose asChild>
                          <a
                            href={link.to}
                            target="_blank"
                            className="font-semibold text-base flex items-center hover:text-primary transition-colors"
                          >
                            {link.label} <RiExternalLinkLine className="ml-1 size-4" />
                          </a>
                        </SheetClose>
                      ) : (
                        <SheetClose asChild>
                          <Link
                            to={link.to!}
                            className="font-semibold text-base hover:text-primary transition-colors"
                          >
                            {link.label}
                          </Link>
                        </SheetClose>
                      )}
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
