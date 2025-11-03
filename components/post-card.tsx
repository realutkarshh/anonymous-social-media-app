"use client"

import { Heart, MessageCircle, Share, Bookmark } from "lucide-react"
import { useState } from "react"

interface PostCardProps {
  post: {
    id: number
    alias: string
    category: string
    content: string
    timestamp: string
    likes: number
    comments: number
    liked: boolean
    saved?: boolean
    image?: string
  }
  onLike: () => void
  onSave?: () => void
}

const categoryColors: Record<string, string> = {
  Haunted: "bg-purple-500/20 text-purple-600 dark:text-purple-400",
  Travel: "bg-blue-500/20 text-blue-600 dark:text-blue-400",
  Emotional: "bg-pink-500/20 text-pink-600 dark:text-pink-400",
  Weird: "bg-orange-500/20 text-orange-600 dark:text-orange-400",
  Dreams: "bg-indigo-500/20 text-indigo-600 dark:text-indigo-400",
}

export function PostCard({ post, onLike, onSave }: PostCardProps) {
  const [showActions, setShowActions] = useState(false)

  return (
    <article className="bg-card rounded-2xl border border-border p-4 md:p-6 hover:shadow-lg hover:border-primary/30 transition-all duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary via-accent to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg">
            {post.alias[0]}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-foreground">{post.alias}</span>
              <span
                className={`text-xs px-3 py-1 rounded-full font-medium ${
                  categoryColors[post.category] || "bg-muted text-muted-foreground"
                }`}
              >
                {post.category}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{post.timestamp}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <p className="text-base leading-relaxed mb-4 text-pretty text-foreground">{post.content}</p>

      {/* Image */}
      {post.image && (
        <div className="mb-4 rounded-xl overflow-hidden bg-muted">
          <img
            src={post.image || "/placeholder.svg"}
            alt="Post content"
            className="w-full h-auto max-h-96 object-cover"
          />
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-muted-foreground py-3 border-t border-border">
        <span>{post.comments} replies</span>
        <span>{post.likes} likes</span>
      </div>

      <div className="flex items-center justify-around gap-2 pt-3 border-t border-border">
        <button
          onClick={onLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors font-medium ${
            post.liked ? "text-red-500 bg-red-500/10" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
          title="Like this post"
        >
          <Heart className="w-5 h-5" fill={post.liked ? "currentColor" : "none"} />
          <span className="hidden sm:inline">Like</span>
        </button>
        <button
          className="flex-1 flex items-center justify-center gap-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors font-medium"
          title="Reply to this post"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">Reply</span>
        </button>
        <button
          className="flex-1 flex items-center justify-center gap-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground rounded-lg transition-colors font-medium"
          title="Share this post"
        >
          <Share className="w-5 h-5" />
          <span className="hidden sm:inline">Share</span>
        </button>
        <button
          onClick={onSave}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors font-medium ${
            post.saved ? "text-primary bg-primary/10" : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
          title={post.saved ? "Remove from saved" : "Save this post"}
        >
          <Bookmark className="w-5 h-5" fill={post.saved ? "currentColor" : "none"} />
          <span className="hidden sm:inline">Save</span>
        </button>
      </div>
    </article>
  )
}
