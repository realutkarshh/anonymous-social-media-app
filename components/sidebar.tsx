"use client"

import { Home, Compass, Bookmark, User, Settings, TrendingUp } from "lucide-react"
import Link from "next/link"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Bookmark, label: "Saved", href: "/saved" },
  { icon: User, label: "Profile", href: "/profile" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

const trendingTags = [
  { tag: "#Haunted", posts: 2841 },
  { tag: "#Travel", posts: 5230 },
  { tag: "#Emotional", posts: 3192 },
  { tag: "#Weird", posts: 1847 },
  { tag: "#Dreams", posts: 2156 },
]

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-border bg-card h-screen flex flex-col p-6 overflow-y-auto hidden md:flex">
      {/* Navigation */}
      <nav className="space-y-2 flex-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted transition-colors group"
          >
            <item.icon className="w-6 h-6 group-hover:text-primary transition-colors" />
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* Trending Section */}
      <div className="border-t border-border pt-6">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-lg">Trending</h3>
        </div>
        <div className="space-y-3">
          {trendingTags.map((item) => (
            <div key={item.tag} className="p-3 rounded-lg bg-muted hover:bg-muted/70 transition-colors cursor-pointer">
              <p className="font-semibold text-sm">{item.tag}</p>
              <p className="text-xs text-muted-foreground">{item.posts} posts</p>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
