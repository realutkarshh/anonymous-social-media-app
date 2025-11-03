"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useMediaQuery } from "@/hooks/use-mobile"
import { Trash2, Plus, Folder } from "lucide-react"

interface SavedPost {
  id: number
  alias: string
  category: string
  content: string
  timestamp: string
  likes: number
  comments: number
  image?: string
}

interface Collection {
  id: string
  name: string
  description: string
  posts: SavedPost[]
  color: string
}

// Mock saved posts data
const mockSavedPosts: SavedPost[] = [
  {
    id: 1,
    alias: "Traveler_1023",
    category: "Travel",
    content:
      "Just experienced the most breathtaking sunset at an abandoned lighthouse. The way the light hit the water felt like pure magic.",
    timestamp: "2 hours ago",
    likes: 324,
    comments: 28,
    image: "/placeholder.svg?key=lmn9p",
  },
  {
    id: 3,
    alias: "Emotional_Soul",
    category: "Emotional",
    content:
      "Sometimes the hardest part isn't moving on, it's forgiving yourself for the time you wasted. Today I finally did.",
    timestamp: "6 hours ago",
    likes: 1203,
    comments: 234,
  },
]

const mockCollections: Collection[] = [
  {
    id: "1",
    name: "Inspiring Stories",
    description: "Posts that touched my heart",
    posts: mockSavedPosts.slice(0, 1),
    color: "from-pink-500 to-rose-500",
  },
  {
    id: "2",
    name: "Travel Inspiration",
    description: "Places and stories from around the world",
    posts: mockSavedPosts.slice(1, 2),
    color: "from-blue-500 to-cyan-500",
  },
]

export default function SavedPage() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [collections, setCollections] = useState(mockCollections)
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null)
  const [newCollectionName, setNewCollectionName] = useState("")
  const [showNewCollection, setShowNewCollection] = useState(false)

  const currentCollection = selectedCollection ? collections.find((c) => c.id === selectedCollection) : null

  const handleCreateCollection = () => {
    if (!newCollectionName.trim()) return

    const newCollection: Collection = {
      id: Date.now().toString(),
      name: newCollectionName,
      description: "New collection",
      posts: [],
      color: `from-purple-500 to-pink-500`,
    }

    setCollections([...collections, newCollection])
    setNewCollectionName("")
    setShowNewCollection(false)
  }

  const handleDeleteCollection = (id: string) => {
    setCollections(collections.filter((c) => c.id !== id))
    if (selectedCollection === id) {
      setSelectedCollection(null)
    }
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onCreatePost={() => {}} />

        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-6xl mx-auto p-4 md:p-6 mb-20 md:mb-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold">Saved Collections</h1>
                <p className="text-muted-foreground mt-1">Organize and revisit your favorite posts</p>
              </div>
              <button
                onClick={() => setShowNewCollection(!showNewCollection)}
                className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">New Collection</span>
              </button>
            </div>

            {/* New Collection Form */}
            {showNewCollection && (
              <div className="bg-card rounded-2xl border border-border p-6 mb-6">
                <label className="block text-sm font-semibold mb-3">Collection Name</label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newCollectionName}
                    onChange={(e) => setNewCollectionName(e.target.value)}
                    placeholder="e.g., Travel Stories, Inspirational Quotes..."
                    className="flex-1 bg-muted border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary"
                    onKeyPress={(e) => e.key === "Enter" && handleCreateCollection()}
                  />
                  <button
                    onClick={handleCreateCollection}
                    className="px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => setShowNewCollection(false)}
                    className="px-6 py-2 border border-border text-foreground hover:bg-muted rounded-lg font-medium transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Collections Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-2xl border border-border p-4 space-y-2">
                  <h2 className="text-lg font-bold px-3 py-2">Your Collections</h2>
                  {collections.length === 0 ? (
                    <p className="text-sm text-muted-foreground px-3 py-2">
                      No collections yet. Create one to get started!
                    </p>
                  ) : (
                    collections.map((collection) => (
                      <div key={collection.id}>
                        <button
                          onClick={() => setSelectedCollection(collection.id)}
                          className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all text-left ${
                            selectedCollection === collection.id
                              ? "bg-primary/10 border-l-2 border-primary"
                              : "hover:bg-muted"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${collection.color} flex-shrink-0 flex items-center justify-center text-white`}
                          >
                            <Folder className="w-5 h-5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-semibold truncate">{collection.name}</p>
                            <p className="text-xs text-muted-foreground">{collection.posts.length} posts</p>
                          </div>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Collection Content */}
              <div className="lg:col-span-2">
                {currentCollection ? (
                  <div className="space-y-6">
                    <div className="bg-card rounded-2xl border border-border p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold mb-2">{currentCollection.name}</h2>
                          <p className="text-muted-foreground">{currentCollection.description}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteCollection(currentCollection.id)}
                          className="p-2 hover:bg-muted text-destructive rounded-lg transition-colors"
                          aria-label="Delete collection"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-sm text-muted-foreground">{currentCollection.posts.length} saved posts</p>
                    </div>

                    {currentCollection.posts.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-64 text-center">
                        <Folder className="w-16 h-16 text-muted-foreground/30 mb-4" />
                        <p className="text-lg font-semibold mb-2">No posts in this collection</p>
                        <p className="text-muted-foreground">Start saving posts to add them here</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {currentCollection.posts.map((post) => (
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

                            <div className="flex items-center justify-between text-sm text-muted-foreground pt-3 border-t border-border">
                              <span>{post.comments} replies</span>
                              <span>{post.likes} likes</span>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-96 text-center">
                    <Folder className="w-16 h-16 text-muted-foreground/30 mb-4" />
                    <p className="text-lg font-semibold mb-2">Select a collection</p>
                    <p className="text-muted-foreground">Choose a collection from the left to view saved posts</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>

      {isMobile && <BottomNav onCreatePost={() => {}} />}
    </div>
  )
}
