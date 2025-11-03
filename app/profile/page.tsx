"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useMediaQuery } from "@/hooks/use-mobile"
import { Heart, MessageCircle, Bookmark } from "lucide-react"

interface UserPost {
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

// Mock user data
const userPosts: UserPost[] = [
  {
    id: 1,
    alias: "You_Anonymous",
    category: "Travel",
    content:
      "Just witnessed the most incredible aurora borealis tonight. The colors danced across the sky like nothing I've ever seen before.",
    timestamp: "2 days ago",
    likes: 234,
    comments: 18,
    liked: true,
    image: "/aurora-borealis-northern-lights.jpg",
  },
  {
    id: 2,
    alias: "You_Anonymous",
    category: "Emotional",
    content:
      "Today marks 1 year since I decided to finally be true to myself. The fear was real, but the freedom is indescribable.",
    timestamp: "5 days ago",
    likes: 512,
    comments: 67,
    liked: false,
  },
  {
    id: 3,
    alias: "You_Anonymous",
    category: "Dreams",
    content: "I keep dreaming about a place I've never been. It feels like a memory from another life.",
    timestamp: "1 week ago",
    likes: 156,
    comments: 23,
    liked: false,
  },
]

export default function ProfilePage() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [stats] = useState({
    posts: userPosts.length,
    followers: 1284,
    following: 342,
  })

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onCreatePost={() => {}} />

        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-2xl mx-auto p-4 md:p-6 mb-20 md:mb-0">
            {/* Profile Header */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-6">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-primary-foreground font-bold text-4xl">
                  Y
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
                  <p className="text-muted-foreground">Share your anonymous stories with the world</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 w-full max-w-xs mt-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary">{stats.posts}</div>
                    <div className="text-xs text-muted-foreground mt-1">Posts</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary">{stats.followers}</div>
                    <div className="text-xs text-muted-foreground mt-1">Followers</div>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-primary">{stats.following}</div>
                    <div className="text-xs text-muted-foreground mt-1">Following</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 w-full max-w-xs mt-6">
                  <button className="flex-1 px-6 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all">
                    Edit Profile
                  </button>
                  <button className="flex-1 px-6 py-2 border border-border text-foreground hover:bg-muted rounded-lg font-medium transition-all">
                    Share Profile
                  </button>
                </div>
              </div>
            </div>

            {/* Bio Section */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-6">
              <h2 className="text-lg font-bold mb-4">About Me</h2>
              <p className="text-foreground leading-relaxed">
                I'm a storyteller, traveler, and dreamer. I share my experiences anonymously to connect with others in a
                meaningful way. Every post represents a moment of vulnerability, growth, or wonder.
              </p>
            </div>

            {/* Posts Section */}
            <div>
              <h2 className="text-lg font-bold mb-4">Your Posts</h2>
              <div className="space-y-4">
                {userPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-card rounded-2xl border border-border p-4 md:p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
                          Y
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

                    <div className="flex items-center justify-around gap-2 pt-3 border-t border-border">
                      <button
                        className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors font-medium ${
                          post.liked
                            ? "text-red-500 bg-red-500/10"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <Heart className="w-5 h-5" fill={post.liked ? "currentColor" : "none"} />
                        <span className="hidden sm:inline">Like</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors font-medium">
                        <MessageCircle className="w-5 h-5" />
                        <span className="hidden sm:inline">Reply</span>
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors font-medium">
                        <Bookmark className="w-5 h-5" />
                        <span className="hidden sm:inline">Save</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {isMobile && <BottomNav onCreatePost={() => {}} />}
    </div>
  )
}
