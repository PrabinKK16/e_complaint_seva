"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { cn } from "@/lib/utils"
import { Menu, Home, BarChart3, Shield, FileText, User } from "lucide-react"

const navigationItems = [
  {
    title: "Home",
    href: "/",
    icon: Home,
    description: "Landing page and login",
  },
  {
    title: "Submit Complaint",
    href: "/user",
    icon: User,
    description: "Register new complaints",
  },
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
    description: "View analytics and manage complaints",
  },
  {
    title: "Officer Panel",
    href: "/officer",
    icon: Shield,
    description: "Update complaint status",
  },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const NavItems = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={cn("flex gap-2", mobile ? "flex-col space-y-2" : "flex-row")}>
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => mobile && setIsOpen(false)}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              mobile ? "w-full justify-start" : "justify-center",
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
            )}
          >
            <Icon className="h-4 w-4" />
            <span className={mobile ? "block" : "hidden md:block"}>{item.title}</span>
          </Link>
        )
      })}
    </div>
  )

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl text-primary">eComplaintSeva</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex">
            <NavItems />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between pb-4 border-b">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <span className="font-bold text-xl text-primary">eComplaintSeva</span>
                    </div>
                  </div>

                  <div className="flex-1 py-6">
                    <div className="space-y-4">
                      {navigationItems.map((item) => {
                        const Icon = item.icon
                        const isActive = pathname === item.href

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                              "flex flex-col gap-1 p-4 rounded-lg border transition-colors",
                              isActive
                                ? "bg-primary/10 border-primary/20 text-primary"
                                : "border-border hover:bg-secondary/50",
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="h-5 w-5" />
                              <span className="font-medium">{item.title}</span>
                            </div>
                            <p className="text-xs text-muted-foreground ml-8">{item.description}</p>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
