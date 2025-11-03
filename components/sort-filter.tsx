"use client"

interface SortOption {
  value: string
  label: string
}

interface SortFilterProps {
  options: SortOption[]
  selected: string
  onSort: (value: string) => void
  variant?: "buttons" | "dropdown"
}

export function SortFilter({ options, selected, onSort, variant = "buttons" }: SortFilterProps) {
  if (variant === "dropdown") {
    return (
      <select
        value={selected}
        onChange={(e) => onSort(e.target.value)}
        className="bg-card border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    )
  }

  return (
    <div className="flex gap-2">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSort(opt.value)}
          className={`px-4 py-2 rounded-lg font-medium transition-all ${
            selected === opt.value
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}
