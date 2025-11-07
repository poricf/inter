"use client"
import { useState } from "react"
import { HoveredLink, Menu, MenuItem } from "@/components/ui/navbar-menu"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="relative w-full flex items-center justify-center pt-4 fixed top-0 left-0 right-0 z-50">
      <div className={cn("fixed top-4 inset-x-0 max-w-2xl mx-auto z-50")}>
        <Menu setActive={setActive}>
          <MenuItem setActive={setActive} active={active} item="Features">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink href="#features">Feature Overview</HoveredLink>
              <HoveredLink href="#features-detail">Learn More</HoveredLink>
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item="Products">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink href="#products">Our Products</HoveredLink>
              <HoveredLink href="#products-detail">Explore</HoveredLink>
            </div>
          </MenuItem>
          <MenuItem setActive={setActive} active={active} item="Privacy">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink href="#privacy">Privacy Policy</HoveredLink>
              <HoveredLink href="#privacy-detail">Details</HoveredLink>
            </div>
          </MenuItem>
        </Menu>
      </div>
    </div>
  )
}
