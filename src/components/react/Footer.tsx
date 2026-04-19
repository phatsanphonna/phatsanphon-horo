import type { FC } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const Footer: FC = () => {
  return (
    <footer className="py-6 md:py-8 border-t border-border/40 mt-10">
      <div className="container max-w-6xl mx-auto px-4 flex flex-col items-center justify-center gap-2">
        <p className="text-sm text-muted-foreground text-center">
          Built with ❤️ by{" "}
          <HoverCard>
            <HoverCardTrigger asChild>
              <a
                href="https://github.com/phatsanphonna"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-foreground hover:text-primary transition-all underline decoration-border/50 underline-offset-4 cursor-pointer"
              >
                @phatsanphonna
              </a>
            </HoverCardTrigger>
            <HoverCardContent className="w-80">
              <div className="flex justify-between space-x-4">
                <Avatar>
                  <AvatarImage src="https://github.com/phatsanphonna.png" />
                  <AvatarFallback className="bg-primary/10 text-primary font-semibold">P</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">@phatsanphonna</h4>
                  <p className="text-sm text-muted-foreground">
                    Engineer & Travel Storyteller. Exploring the world and building cool things.
                  </p>
                  {/* <div className="flex items-center pt-2">
                    <CalendarDays className="mr-2 h-4 w-4 opacity-70" />{" "}
                    <span className="text-xs text-muted-foreground">
                      Joined April 2026
                    </span>
                  </div> */}
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        </p>
        <p className="text-xs text-muted-foreground/70 text-center">
          Powered by TanStack Start, shadcn/ui and Vercel.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
