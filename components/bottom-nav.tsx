"use client"

import { Home, Compass, Bookmark, User, Plus } from "lucide-react"
import Link from "next/link"

interface BottomNavProps {
  onCreatePost: () => void
}

export function BottomNav({ onCreatePost }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border flex items-center justify-around h-20 md:hidden">
      <Link
        href="/"
        className="flex flex-col items-center justify-center w-full h-full text-primary hover:text-primary/80 transition-colors"
      >
        <Home className="w-6 h-6" />
      </Link>
      <Link
        href="/explore"
        className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-foreground transition-colors"
      >
        <Compass className="w-6 h-6" />
      </Link>
      <button
        onClick={onCreatePost}
        className="flex flex-col items-center justify-center w-full h-full text-primary hover:text-primary/80 transition-colors"
      >
        <Plus className="w-8 h-8 bg-primary text-primary-foreground rounded-full p-2" />
      </button>
      <Link
        href="/saved"
        className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-foreground transition-colors"
      >
        <Bookmark className="w-6 h-6" />
      </Link>
      <Link
        href="/profile"
        className="flex flex-col items-center justify-center w-full h-full text-muted-foreground hover:text-foreground transition-colors"
      >
        <User className="w-6 h-6" />
      </Link>
    </nav>
  )
}
