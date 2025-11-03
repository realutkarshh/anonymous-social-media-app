"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { useMediaQuery } from "@/hooks/use-mobile"
import { Bell, Lock, Eye, Trash2, LogOut, Save } from "lucide-react"

export default function SettingsPage() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [settings, setSettings] = useState({
    notifications: {
      likes: true,
      comments: true,
      follows: true,
      email: false,
    },
    privacy: {
      profilePrivate: false,
      allowMessages: true,
      showActivity: true,
    },
    content: {
      hideExplicit: false,
      hideSensitive: false,
    },
  })

  const [saved, setSaved] = useState(false)

  const handleToggle = (section: string, setting: string) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [setting]: !prev[section as keyof typeof prev][setting as keyof any],
      },
    }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {!isMobile && <Sidebar />}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onCreatePost={() => {}} />

        <main className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="max-w-2xl mx-auto p-4 md:p-6 mb-20 md:mb-0">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold">Settings</h1>
              <p className="text-muted-foreground mt-1">Manage your preferences and account</p>
            </div>

            {/* Save Confirmation */}
            {saved && (
              <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 text-green-600 rounded-lg flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                Settings saved successfully!
              </div>
            )}

            {/* Notification Settings */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Bell className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Notifications</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Likes & Reactions</p>
                    <p className="text-sm text-muted-foreground mt-1">Get notified when someone likes your post</p>
                  </div>
                  <button
                    onClick={() => handleToggle("notifications", "likes")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.notifications.likes ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.notifications.likes}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.notifications.likes ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Comments & Replies</p>
                    <p className="text-sm text-muted-foreground mt-1">Get notified about replies to your posts</p>
                  </div>
                  <button
                    onClick={() => handleToggle("notifications", "comments")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.notifications.comments ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.notifications.comments}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.notifications.comments ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Email Notifications</p>
                    <p className="text-sm text-muted-foreground mt-1">Receive email digests of your activity</p>
                  </div>
                  <button
                    onClick={() => handleToggle("notifications", "email")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.notifications.email ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.notifications.email}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.notifications.email ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Privacy Settings */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Privacy & Safety</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Private Profile</p>
                    <p className="text-sm text-muted-foreground mt-1">Only approved followers can see your posts</p>
                  </div>
                  <button
                    onClick={() => handleToggle("privacy", "profilePrivate")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.privacy.profilePrivate ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.privacy.profilePrivate}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.privacy.profilePrivate ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Allow Direct Messages</p>
                    <p className="text-sm text-muted-foreground mt-1">Users can send you private messages</p>
                  </div>
                  <button
                    onClick={() => handleToggle("privacy", "allowMessages")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.privacy.allowMessages ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.privacy.allowMessages}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.privacy.allowMessages ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Show Activity Status</p>
                    <p className="text-sm text-muted-foreground mt-1">Let others see when you're active</p>
                  </div>
                  <button
                    onClick={() => handleToggle("privacy", "showActivity")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.privacy.showActivity ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.privacy.showActivity}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.privacy.showActivity ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Content Settings */}
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Eye className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold">Content Preferences</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Hide Explicit Content</p>
                    <p className="text-sm text-muted-foreground mt-1">Filter posts marked as explicit</p>
                  </div>
                  <button
                    onClick={() => handleToggle("content", "hideExplicit")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.content.hideExplicit ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.content.hideExplicit}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.content.hideExplicit ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-4 border-b border-border last:border-b-0">
                  <div>
                    <p className="font-semibold">Hide Sensitive Content</p>
                    <p className="text-sm text-muted-foreground mt-1">Hide potentially sensitive topics</p>
                  </div>
                  <button
                    onClick={() => handleToggle("content", "hideSensitive")}
                    className={`w-12 h-6 rounded-full transition-all ${
                      settings.content.hideSensitive ? "bg-primary" : "bg-muted"
                    }`}
                    role="switch"
                    aria-checked={settings.content.hideSensitive}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-card transition-transform ${
                        settings.content.hideSensitive ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-card rounded-2xl border border-destructive/30 p-6 md:p-8 mb-6">
              <h2 className="text-xl font-bold text-destructive mb-6">Danger Zone</h2>

              <div className="space-y-3">
                <button className="w-full flex items-center justify-between p-4 border border-destructive/30 hover:bg-destructive/5 rounded-lg transition-colors text-left">
                  <div className="flex items-center gap-3">
                    <Trash2 className="w-5 h-5 text-destructive" />
                    <div>
                      <p className="font-semibold">Clear Data</p>
                      <p className="text-sm text-muted-foreground">Delete your history and cached data</p>
                    </div>
                  </div>
                </button>

                <button className="w-full flex items-center justify-between p-4 border border-destructive/30 hover:bg-destructive/5 rounded-lg transition-colors text-left">
                  <div className="flex items-center gap-3">
                    <LogOut className="w-5 h-5 text-destructive" />
                    <div>
                      <p className="font-semibold">Logout</p>
                      <p className="text-sm text-muted-foreground">Sign out from your account</p>
                    </div>
                  </div>
                </button>

                <button className="w-full flex items-center justify-between p-4 border border-destructive/30 hover:bg-destructive/5 rounded-lg transition-colors text-left">
                  <div className="flex items-center gap-3">
                    <Trash2 className="w-5 h-5 text-destructive" />
                    <div>
                      <p className="font-semibold">Delete Account</p>
                      <p className="text-sm text-muted-foreground">Permanently delete your account and all data</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex gap-3 sticky bottom-6">
              <button
                onClick={handleSave}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all"
              >
                <Save className="w-5 h-5" />
                <span>Save Settings</span>
              </button>
            </div>
          </div>
        </main>
      </div>

      {isMobile && <BottomNav onCreatePost={() => {}} />}
    </div>
  )
}
