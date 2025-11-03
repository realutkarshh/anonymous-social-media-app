"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useMediaQuery } from "@/hooks/use-mobile"
import { Search } from "lucide-react"

interface Post {
  id: number
  alias: string
  category: string
  content: string
  timestamp: string
  likes: number
  comments: number
  liked: boolean
  image?: string
}

// Mock data for explore - in a real app this would come from your backend
const allPosts: Post[] = [
  {
    id: 1,
    alias: "Explorer_2048",
    category: "Travel",
    content:
      "Just discovered a hidden waterfall in Iceland that's not on any maps. The locals say it appears and disappears with the seasons.",
    timestamp: "1 hour ago",
    likes: 234,
    comments: 18,
    liked: false,
    image: "/hidden-waterfall-iceland.jpg",
  },
  {
    id: 2,
    alias: "Night_Walker",
    category: "Haunted",
    content:
      "Something has been moving through my walls at 3 AM. I've set up cameras. I'm terrified of what they might show.",
    timestamp: "3 hours ago",
    likes: 512,
    comments: 67,
    liked: false,
    image: "/dark-abandoned-house-interior.jpg",
  },
  {
    id: 3,
    alias: "Heart_Seeker",
    category: "Emotional",
    content: "After 10 years, I finally found the courage to reach out. They responded. My hands are still shaking.",
    timestamp: "2 hours ago",
    likes: 1203,
    comments: 234,
    liked: false,
  },
  {
    id: 4,
    alias: "Cosmic_Dreamer",
    category: "Dreams",
    content:
      "Had the most vivid dream where I could fly. It felt so real that I woke up crying because I couldn't do it anymore.",
    timestamp: "4 hours ago",
    likes: 678,
    comments: 89,
    liked: false,
  },
  {
    id: 5,
    alias: "Mystery_Inc",
    category: "Weird",
    content:
      "Found a photograph of myself in a thrift store from the 1970s. I was born in 1995. I still don't have an explanation.",
    timestamp: "5 hours ago",
    likes: 892,
    comments: 145,
    liked: false,
    image: "/vintage-photograph-mystery.jpg",
  },
  {
    id: 6,
    alias: "World_Wander",
    category: "Travel",
    content:
      "Stayed with locals in rural Thailand. They treated me like family. This is why I travel—to find humanity in unexpected places.",
    timestamp: "6 hours ago",
    likes: 456,
    comments: 52,
    liked: false,
  },
]

const categories = [
  { name: "Travel", emoji: "✈️" },
  { name: "Haunted", emoji: "👻" },
  { name: "Emotional", emoji: "💔" },
  { name: "Weird", emoji: "🌀" },
  { name: "Dreams", emoji: "💭" },
]

export default function ExplorePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [sortBy, setSortBy] = useState<"trending" | "newest">("trending")
  const isMobile = useMediaQuery("(max-width: 768px)")

  const filteredPosts = allPosts
    .filter((post) => {
      if (selectedCategory && post.category !== selectedCategory) return false
      if (searchQuery && !post.content.toLowerCase().includes(searchQuery.toLowerCase())) return false
      return true
    })
    .sort((a, b) => {
      if (sortBy === "trending") {
        return b.likes - a.likes
      }
      return 0
    })

  const handleLike = (postId: number) => {
    // Handle like logic
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onCreatePost={() => {}} />

        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6 mb-20 md:mb-0">
            {/* Search Bar */}
            <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-30 pb-4">
              <div className="relative">
                <Search className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search posts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-card border border-border rounded-lg pl-12 pr-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                Explore Categories
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`p-3 rounded-lg font-medium transition-all ${
                    selectedCategory === null
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  All
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`p-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                      selectedCategory === cat.name
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{cat.emoji}</span>
                    <span className="hidden sm:inline">{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="flex gap-2">
              <button
                onClick={() => setSortBy("trending")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  sortBy === "trending"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                Trending
              </button>
              <button
                onClick={() => setSortBy("newest")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  sortBy === "newest"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                Newest
              </button>
            </div>

            {/* Posts */}
            <div className="space-y-4">
              {filteredPosts.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-center">
                  <p className="text-lg font-semibold mb-2">No posts found</p>
                  <p className="text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-card rounded-2xl border border-border p-4 md:p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
                          {post.alias[0]}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-foreground">{post.alias}</span>
                            <span className="text-xs px-3 py-1 rounded-full font-medium bg-primary/20 text-primary">
                              {post.category}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{post.timestamp}</p>
                        </div>
                      </div>
                    </div>

                    <p className="text-base leading-relaxed mb-4 text-pretty text-foreground">{post.content}</p>

                    {post.image && (
                      <div className="mb-4 rounded-xl overflow-hidden bg-muted">
                        <img
                          src={post.image || "/placeholder.svg"}
                          alt="Post content"
                          className="w-full h-auto max-h-96 object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between text-sm text-muted-foreground py-3 border-t border-border">
                      <span>{post.comments} replies</span>
                      <span>{post.likes} likes</span>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </main>
      </div>

      {isMobile && <BottomNav onCreatePost={() => {}} />}
    </div>
  )
}
