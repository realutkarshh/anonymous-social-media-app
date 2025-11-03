"use client"

import { PostCard } from "./post-card"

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

interface FeedProps {
  posts: Post[]
  onLike: (postId: number) => void
}

export function Feed({ posts, onLike }: FeedProps) {
  return (
    <main className="flex-1 overflow-y-auto scrollbar-hide">
      <div className="max-w-2xl mx-auto p-4 md:p-6 space-y-4 mb-20 md:mb-0">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <p className="text-lg font-semibold mb-2">No posts yet</p>
            <p className="text-muted-foreground">Be the first to share a story</p>
          </div>
        ) : (
          posts.map((post) => <PostCard key={post.id} post={post} onLike={() => onLike(post.id)} />)
        )}
      </div>
    </main>
  )
}
