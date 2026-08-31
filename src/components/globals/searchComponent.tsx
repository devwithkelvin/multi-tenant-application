import { Search } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"

export default function SearchBar() {
  return (
    <div className="flex  justify-end mt-3">
    <InputGroup className="w-full rounded-xs md:max-w-xs">
      <InputGroupInput placeholder="phones,tv,laptops,sofas..." />
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
    </InputGroup>
    </div>
  )
}
