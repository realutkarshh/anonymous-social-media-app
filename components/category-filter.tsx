"use client"

interface CategoryFilterProps {
  categories: Array<{ name: string; emoji?: string }>
  selected: string | null
  onSelect: (category: string | null) => void
  variant?: "buttons" | "dropdown"
}

export function CategoryFilter({ categories, selected, onSelect, variant = "buttons" }: CategoryFilterProps) {
  if (variant === "dropdown") {
    return (
      <select
        value={selected || ""}
        onChange={(e) => onSelect(e.target.value || null)}
        className="bg-card border border-border rounded-lg px-4 py-2 text-foreground outline-none focus:ring-2 focus:ring-primary"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat.name} value={cat.name}>
            {cat.emoji && `${cat.emoji} `}
            {cat.name}
          </option>
        ))}
      </select>
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-4 py-2 rounded-lg font-medium transition-all ${
          selected === null
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground hover:text-foreground"
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat.name}
          onClick={() => onSelect(cat.name)}
          className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
            selected === cat.name
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:text-foreground"
          }`}
        >
          {cat.emoji && <span>{cat.emoji}</span>}
          <span className="hidden sm:inline">{cat.name}</span>
        </button>
      ))}
    </div>
  )
}
