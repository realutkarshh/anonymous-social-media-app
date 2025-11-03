"use client"

import { X } from "lucide-react"

interface FilterOption {
  label: string
  value: string
  checked: boolean
}

interface FilterPanelProps {
  title: string
  options: FilterOption[]
  onChange: (value: string, checked: boolean) => void
  onClose?: () => void
  isOpen?: boolean
}

export function FilterPanel({ title, options, onChange, onClose, isOpen = true }: FilterPanelProps) {
  if (!isOpen) return null

  return (
    <div className="bg-card rounded-2xl border border-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">{title}</h3>
        {onClose && (
          <button onClick={onClose} className="p-1 hover:bg-muted rounded-lg transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={option.checked}
              onChange={(e) => onChange(option.value, e.target.checked)}
              className="w-4 h-4 rounded border-border bg-muted accent-primary cursor-pointer"
            />
            <span className="text-sm text-foreground">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
