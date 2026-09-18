import Image from "next/image"
import { logo } from "../../../../public/images"
import { ModeToggle } from "../themes/themeToggle"
export default function AuthenticationNavbar() {
  return (
    <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-sm">
      <nav className="mx-auto flex w-[95vw] items-center justify-between p-2 md:w-[80vw]">
        <Image className="w-30" src={logo} alt="logo icon" />
        <ModeToggle />
      </nav>
    </div>
  )
}