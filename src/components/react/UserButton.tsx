import { Link } from "@tanstack/react-router";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button, buttonVariants } from "../ui/button";
import { RiArrowDownSLine } from "@remixicon/react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

export function UserButton() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) {
    return <div className="w-9 h-9 rounded-full bg-muted animate-pulse" />;
  }

  if (session) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-1 cursor-pointer transition-opacity hover:opacity-80 focus:outline-none rounded-full outline-none">
            <Avatar className="h-9 w-9 border border-border/50">
              <AvatarImage src={session.user.image ?? undefined} alt={session.user.name} />
              <AvatarFallback>{session.user.name.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <RiArrowDownSLine className="size-4 text-muted-foreground hidden sm:block" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{session.user.name}</p>
              <p className="text-xs leading-none text-muted-foreground">{session.user.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link to="/api-keys" className="cursor-pointer">
              จัดการ API Keys
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to="/date-of-birth" className="cursor-pointer">
              จัดการวันเดือนปีเกิด
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem
            className="cursor-pointer text-red-500 focus:text-red-500 focus:bg-red-500/10"
            onClick={async () => {
              await authClient.signOut();
              window.location.reload();
            }}
          >
            ออกจากระบบ
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link to="/signin" className={buttonVariants()}>เข้าสู่ระบบ</Link>
  );
}
