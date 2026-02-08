import { Link, useLocation } from "wouter";
import { useAuth } from "../hooks/use-auth";
import { Button } from "../common/Button";
import LabTests from "../../pages/LabTests";
import { Stethoscope, UserCircle, LogOut, ClipboardList, Activity } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"; // dummy or you can replace with headless ui

export function Navbar() {
  const { user, logoutMutation } = useAuth();
  const [location] = useLocation();

  const isActive = (path) => location === path;

  return (
    <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <span className="font-display font-bold text-xl text-primary tracking-tight">DocNow</span>
          </Link>

          <div className="hidden md:flex md:space-x-8">
            <Link href="/tests">
              <span
                className={`${isActive("/tests")
                    ? "text-primary border-b-2"
                    : "text-muted-foreground"
                  } cursor-pointer`}
              >
                Lab Tests
              </span>
            </Link>

            {user?.role === "admin" && (
              <Link href="/admin">
                <span className={`${isActive("/admin") ? "text-primary border-b-2" : "text-muted-foreground"} cursor-pointer`}>Admin Dashboard</span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-10 w-10 rounded-full">
                    <UserCircle className="h-6 w-6 text-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel>
                    <div className="flex flex-col">
                      <p>{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">My Bookings</Link>
                  </DropdownMenuItem>
                  {user.role === "admin" && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin">Admin Dashboard</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => logoutMutation.mutate()}>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/auth?mode=login">
                  <Button variant="ghost">Log in</Button>
                </Link>
                <Link href="/auth?mode=register">
                  <Button>Sign up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
