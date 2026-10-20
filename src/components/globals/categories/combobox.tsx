"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

interface CategoryComboboxProps {
  categories: string[]
  onCategorySelect?: (category: string | null) => void
}

export default function CategoryCombobox({
  categories = [],
  onCategorySelect,
}: CategoryComboboxProps) {
  return (
    <Combobox
      items={categories}
      onValueChange={(value) => {
        if (onCategorySelect) {
          onCategorySelect(value as string | null)
        }
      }}
    >
      <ComboboxInput placeholder="Select a product category..." />
      <ComboboxContent>
        <ComboboxEmpty>No category found.</ComboboxEmpty>
        <ComboboxList>
          {(item) => (
            <ComboboxItem key={item} value={item} className="capitalize">
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}