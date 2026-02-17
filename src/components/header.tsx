"use client"

import { Moon, Sun } from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function Header() {
  const { setTheme, theme } = useTheme()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-[hsl(var(--background))]/95 backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background))]/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4">
        <div className="mr-4 flex">
          <Link className="mr-6 flex items-center space-x-2" href="/">
            <span className="text-2xl font-bold text-[hsl(var(--primary))]">Mariplex</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <nav className="flex items-center gap-6">
            <Link
              className="text-sm font-medium transition-colors hover:text-[hsl(var(--primary))]"
              href="#pricing"
            >
              Preise
            </Link>
            <Link
              className="text-sm font-medium transition-colors hover:text-[hsl(var(--primary))]"
              href="/login"
            >
              Anmelden
            </Link>
            <Button size="sm" asChild>
              <Link href="/register">Kostenlos starten</Link>
            </Button>
          </nav>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Theme umschalten</span>
          </Button>
        </div>
      </div>
    </header>
  )
}