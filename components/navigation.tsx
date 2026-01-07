"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import {
  Menu,
  Home,
  FileText,
  Upload,
  Brain,
  Building2,
  Shield,
  BarChart3,
  LogOut,
  Bell,
  Settings,
  Search,
} from "lucide-react"

const navigationItems = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/submit-letter", label: "Submit Letter", icon: FileText },
  { href: "/track-letter", label: "Track Letter", icon: Search },
  { href: "/document-processing", label: "Document Processing", icon: Upload },
  { href: "/ai-synopsis", label: "AI Synopsis", icon: Brain },
  { href: "/department-dashboard", label: "Department Dashboard", icon: Building2 },
  { href: "/admin-dashboard", label: "Admin Dashboard", icon: Shield },
  { href: "/reports", label: "Reports & Analytics", icon: BarChart3 },
]

export function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  const NavItems = ({ mobile = false }) => (
    <>
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              isActive
                ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            } ${mobile ? "text-base" : "text-sm"}`}
            onClick={() => mobile && setIsOpen(false)}
          >
            <Icon className="h-5 w-5" />
            {item.label}
            {item.href === "/admin-dashboard" && (
              <Badge variant="secondary" className="ml-auto">
                3
              </Badge>
            )}
          </Link>
        )
      })}
    </>
  )

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:bg-white lg:dark:bg-gray-900 lg:border-r lg:border-gray-200 lg:dark:border-gray-800">
        <div className="flex items-center gap-2 px-6 py-4 border-b border-gray-200 dark:border-gray-800">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900 dark:text-white">CM Letter System</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Gujarat Government</p>
          </div>
        </div>

        <div className="flex-1 px-4 py-6 space-y-2">
          <NavItems />
        </div>

        <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300">
            <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
              <span className="text-xs font-medium">AD</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">Admin User</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">admin@gujarat.gov.in</p>
            </div>
          </div>
          <div className="flex gap-2 mt-3">
            <Link href="/settings">
              {" "}
              {/* Made settings button functional */}
              <Button variant="ghost" size="sm" className="flex-1">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </Link>
            <Button variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <h1 className="font-semibold text-gray-900 dark:text-white">CM Letter System</h1>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Bell className="h-5 w-5" />
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-64">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="font-semibold text-gray-900 dark:text-white">CM Letter System</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Gujarat Government</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <NavItems mobile />
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 mb-3">
                    <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium">AD</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Admin User</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">admin@gujarat.gov.in</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </>
  )
}
