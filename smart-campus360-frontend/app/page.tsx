"use client"

import { useState } from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import Navigation from "@/components/navigation"
import { BookOpen, ClipboardList, UtensilsCrossed, FileText, Bell, ArrowRight, Users, Zap, Globe } from "lucide-react"

const services = [
  {
    id: "library",
    title: "Library Service",
    description: "Browse and manage your book reservations and digital requests",
    icon: BookOpen,
    href: "/library",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "exams",
    title: "Exams Service",
    description: "View exam timetables, results, and class planning",
    icon: ClipboardList,
    href: "/exams",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    id: "cafeteria",
    title: "Cafeteria Service",
    description: "Check daily menus and make meal suggestions",
    icon: UtensilsCrossed,
    href: "/cafeteria",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    id: "admin",
    title: "Administration",
    description: "Request documents and view campus announcements",
    icon: FileText,
    href: "/admin",
    color: "from-orange-500 to-orange-600",
  },
  {
    id: "alerts",
    title: "Alerts & Notifications",
    description: "Stay updated with campus notifications and alerts",
    icon: Bell,
    href: "/alerts",
    color: "from-rose-500 to-rose-600",
  },
]

export default function Dashboard() {
  const [selectedService, setSelectedService] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="w-full">
        <div className="relative h-96 w-full overflow-hidden">
          <img src="/beautiful-modern-university-campus-with-students-a.jpg" alt="SmartCampus" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>

          <div className="absolute inset-0 flex flex-col justify-center items-start px-4 md:px-12">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                SmartCampus<span className="text-primary">360</span>
              </h1>
              <p className="text-xl text-white/90 mb-2 font-light">Smart Services for Smart Students</p>
              <p className="text-lg text-white/80 max-w-2xl">
                Manage your academic life, access campus facilities, and stay connected with everything you need in one
                intelligent platform.
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-16">
            {services.map((service) => {
              const Icon = service.icon
              const isSelected = selectedService === service.id

              return (
                <Link key={service.id} href={service.href}>
                  <Card
                    className={`h-full p-6 cursor-pointer transition-all duration-300 hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 ${
                      isSelected ? "ring-2 ring-primary" : ""
                    } bg-white border-0 dark:bg-slate-900`}
                  >
                    <div className={`bg-gradient-to-br ${service.color} rounded-xl p-4 mb-4 w-fit shadow-md`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold mb-2 text-foreground text-lg">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{service.description}</p>
                    <div className="flex items-center text-primary text-sm font-semibold group">
                      Explore
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Books Available</p>
                  <div className="text-4xl font-bold text-primary">2,450</div>
                </div>
                <div className="bg-primary/10 p-3 rounded-lg">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20 p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Upcoming Exams</p>
                  <div className="text-4xl font-bold text-accent">156</div>
                </div>
                <div className="bg-accent/10 p-3 rounded-lg">
                  <Zap className="w-6 h-6 text-accent" />
                </div>
              </div>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border-emerald-500/20 p-8">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm font-medium mb-2">Active Students</p>
                  <div className="text-4xl font-bold text-emerald-600">8,920</div>
                </div>
                <div className="bg-emerald-500/10 p-3 rounded-lg">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-primary/10 via-transparent to-accent/10 border-slate-200 p-12 mb-12">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Globe className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Unified Platform</h3>
                  <p className="text-sm text-muted-foreground">All campus services in one place</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">Real-time updates and notifications</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Community Driven</h3>
                  <p className="text-sm text-muted-foreground">Connect with students and staff</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="text-center py-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Get Started Today</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Experience the future of campus management with SmartCampus360
            </p>
            <Link href="/login">
              <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl">
                Sign In Now
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
