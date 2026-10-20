"use client"
import { LayoutGrid, Sparkles } from "lucide-react"
import { useState } from "react"
interface CategorySelectionMenuProps {
  categories: string[]
  onSelectCategory?: (category: string | null) => void
}

export default function CategorySelectionMenu({
  categories = [],
  onSelectCategory,
}: CategorySelectionMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const handleSelect = (category: string | null) => {
    setSelectedCategory(category)
    if (onSelectCategory) {
      onSelectCategory(category)
    }
  }
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {/* <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
          Categories
        </h3> */}
        {selectedCategory && (
          <button
            onClick={() => handleSelect(null)}
            className="text-xs text-green-600 dark:text-green-400 hover:underline cursor-pointer font-medium"
          >
            Clear filter
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none md:flex-wrap">
        <button
          onClick={() => handleSelect(null)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer border ${
            selectedCategory === null
              ? "bg-green-600 text-white border-green-600 shadow-sm"
              : "bg-background text-foreground border-border hover:bg-muted"
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5" />
          All
        </button>

        {categories.map((category, index) => {
          const isSelected = selectedCategory === category

          return (
            <button
              key={`${category}-${index}`}
              onClick={() => handleSelect(category)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap cursor-pointer border capitalize ${
                isSelected
                  ? "bg-green-600 text-white border-green-600 shadow-sm"
                  : "bg-background text-foreground border-border hover:bg-muted"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  )
}