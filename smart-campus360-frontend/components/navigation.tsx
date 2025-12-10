"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Bell } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              360
            </div>
            <span className="hidden sm:inline text-foreground">SmartCampus</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/library" className="text-sm text-muted-foreground hover:text-foreground transition">
              Library
            </Link>
            <Link href="/exams" className="text-sm text-muted-foreground hover:text-foreground transition">
              Exams
            </Link>
            <Link href="/cafeteria" className="text-sm text-muted-foreground hover:text-foreground transition">
              Cafeteria
            </Link>
            <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground transition">
              Admin
            </Link>
            <Link href="/alerts" className="text-muted-foreground hover:text-foreground transition relative group">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-2 w-2 h-2 bg-red-500 rounded-full"></span>
              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-foreground text-background text-xs rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                Alerts
              </span>
            </Link>
          </div>

          <Link
            href="/login"
            className="hidden md:inline-flex px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm"
          >
            Sign In
          </Link>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <Link
              href="/library"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded"
            >
              Library
            </Link>
            <Link
              href="/exams"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded"
            >
              Exams
            </Link>
            <Link
              href="/cafeteria"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded"
            >
              Cafeteria
            </Link>
            <Link
              href="/admin"
              className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded"
            >
              Admin
            </Link>
            <Link
              href="/alerts"
              className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded"
            >
              <Bell className="w-5 h-5" />
              Alerts
            </Link>
            <Link
              href="/login"
              className="block mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-medium text-sm text-center"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
