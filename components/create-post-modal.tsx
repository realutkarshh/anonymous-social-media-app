"use client"

import type React from "react"

import { X } from "lucide-react"
import { useState } from "react"

interface CreatePostModalProps {
  onClose: () => void
  onPost: (post: any) => void
}

const categories = ["Travel", "Haunted", "Emotional", "Weird", "Dreams", "Other"]

export function CreatePostModal({ onClose, onPost }: CreatePostModalProps) {
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("Other")
  const [image, setImage] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    const randomAlias = `User_${Math.floor(Math.random() * 9000) + 1000}`
    onPost({
      alias: randomAlias,
      category,
      content,
      image,
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-2xl w-full max-w-2xl max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="text-2xl font-bold">Share Your Story</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Category */}
          <div>
            <label className="block text-sm font-semibold mb-3">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-muted border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold mb-3">Your Story</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your experience, thoughts, or story..."
              className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary resize-none"
              rows={6}
            />
            <p className="text-xs text-muted-foreground mt-2">{content.length} characters</p>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold mb-3">Add Image (Optional)</label>
            <label className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
              {image ? (
                <div className="space-y-2">
                  <img src={image || "/placeholder.svg"} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault()
                      setImage(null)
                    }}
                    className="text-sm text-primary hover:underline"
                  >
                    Remove image
                  </button>
                </div>
              ) : (
                <div>
                  <p className="font-medium">Click to upload an image</p>
                  <p className="text-sm text-muted-foreground">PNG, JPG, GIF up to 10MB</p>
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-6 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className="flex-1 px-6 py-3 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground rounded-lg font-medium transition-all"
            >
              Post Anonymously
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
