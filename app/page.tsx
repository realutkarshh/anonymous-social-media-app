"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Feed } from "@/components/feed"
import { CreatePostModal } from "@/components/create-post-modal"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useMediaQuery } from "@/hooks/use-mobile"

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [posts, setPosts] = useState([
    {
      id: 1,
      alias: "Traveler_1023",
      category: "Travel",
      content:
        "Just experienced the most breathtaking sunset at an abandoned lighthouse. The way the light hit the water felt like pure magic.",
      timestamp: "2 hours ago",
      likes: 324,
      comments: 28,
      liked: false,
      saved: false,
      image: "/sunset-lighthouse.jpg",
    },
    {
      id: 2,
      alias: "Haunted_Explorer",
      category: "Haunted",
      content:
        "My family's old house has been creaking every night for the past week. I swear I heard footsteps in the hallway yesterday.",
      timestamp: "4 hours ago",
      likes: 892,
      comments: 145,
      liked: false,
      saved: false,
      image: "/old-house-hallway-dark.jpg",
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
      liked: false,
      saved: false,
    },
    {
      id: 4,
      alias: "Weird_Stuff_Inc",
      category: "Weird",
      content:
        "Found a message in a bottle at the beach. It's from 1987. The handwriting is pristine. I have no explanation for this.",
      timestamp: "8 hours ago",
      likes: 456,
      comments: 89,
      liked: false,
      saved: false,
      image: "/message-in-bottle-sand-beach.jpg",
    },
  ])
  const [savedPosts, setSavedPosts] = useState<number[]>([])

  const isMobile = useMediaQuery("(max-width: 768px)")

  const handleAddPost = (newPost: any) => {
    const post = {
      id: posts.length + 1,
      ...newPost,
      timestamp: "now",
      likes: 0,
      comments: 0,
      liked: false,
      saved: false,
    }
    setPosts([post, ...posts])
    setIsModalOpen(false)
  }

  const handleLike = (postId: number) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const handleSave = (postId: number) => {
    setSavedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
    setPosts(posts.map((post) => (post.id === postId ? { ...post, saved: !post.saved } : post)))
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Desktop Sidebar */}
      {!isMobile && <Sidebar />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onCreatePost={() => setIsModalOpen(true)} />
        <Feed posts={posts} onLike={handleLike} onSave={handleSave} />
      </div>

      {/* Mobile Bottom Nav */}
      {isMobile && <BottomNav onCreatePost={() => setIsModalOpen(true)} />}

      {/* Create Post Modal */}
      {isModalOpen && <CreatePostModal onClose={() => setIsModalOpen(false)} onPost={handleAddPost} />}
    </div>
  )
}
