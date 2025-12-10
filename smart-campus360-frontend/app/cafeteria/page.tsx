"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UtensilsCrossed, AlertCircle, Send, Calendar } from "lucide-react"

const mockMenus = {
  Monday: ["Grilled Chicken", "Rice Pilaf", "Garden Salad", "Lemon Cake"],
  Tuesday: ["Pasta Carbonara", "Garlic Bread", "Mixed Vegetables", "Ice Cream"],
  Wednesday: ["Fish Fillet", "Sweet Potato", "Steamed Broccoli", "Fruit Salad"],
  Thursday: ["Beef Burger", "French Fries", "Coleslaw", "Chocolate Mousse"],
  Friday: ["Shawarma", "Tahini Sauce", "Tomato Salad", "Baklava"],
}

const mockAnnouncements = [
  { id: 1, message: "Short on grilled chicken today", type: "shortage", date: "2025-01-08" },
  { id: 2, message: "Restaurant closed for maintenance tomorrow", type: "closing", date: "2025-01-07" },
]

const getWeekDates = () => {
  const today = new Date(2025, 0, 8) // Jan 8, 2025 (Wednesday)
  const dayOfWeek = today.getDay()
  const startOfWeek = new Date(today)
  startOfWeek.setDate(today.getDate() - dayOfWeek + 1) // Monday

  const dates: Record<string, string> = {}
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

  days.forEach((day, idx) => {
    const date = new Date(startOfWeek)
    date.setDate(startOfWeek.getDate() + idx)
    dates[day] = date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  })

  return dates
}

const weekDates = getWeekDates()

export default function CafeteriaPage() {
  const [suggestion, setSuggestion] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmitSuggestion = () => {
    if (suggestion.trim()) {
      setSubmitted(true)
      setSuggestion("")
      setTimeout(() => setSubmitted(false), 3000)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Cafeteria Service</h1>
          <p className="text-muted-foreground">Check menus, announcements, and share your meal suggestions</p>
        </div>

        <Tabs defaultValue="menu" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="menu">Weekly Menu</TabsTrigger>
            <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
          </TabsList>

          {/* Weekly Menu */}
          <TabsContent value="menu" className="space-y-4">
            <div className="flex items-center gap-2 mb-4 text-muted-foreground">
              <Calendar className="w-5 h-5" />
              <p className="text-sm">Week of Jan 8 - Jan 12, 2025</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
              {Object.entries(mockMenus).map(([day, items]) => (
                <Card key={day} className="p-6 hover:shadow-md transition">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <UtensilsCrossed className="w-5 h-5 text-primary" />
                      <h3 className="font-semibold text-foreground">{day}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{weekDates[day]}</p>
                  </div>
                  <ul className="space-y-2">
                    {items.map((item, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Student Suggestions */}
          <TabsContent value="suggestions" className="space-y-4">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-foreground mb-4">Suggest a Meal</h3>
              <Textarea
                placeholder="What meal would you like to see in our menu? (e.g., type of cuisine, specific dish, etc.)"
                className="mb-4 min-h-24"
                value={suggestion}
                onChange={(e) => setSuggestion(e.target.value)}
              />
              <Button onClick={handleSubmitSuggestion} className="w-full sm:w-auto" disabled={!suggestion.trim()}>
                <Send className="w-4 h-4 mr-2" />
                Submit Suggestion
              </Button>
              {submitted && (
                <p className="mt-4 text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full"></span>
                  Thanks for your suggestion! It will be reviewed by our team.
                </p>
              )}
            </Card>
          </TabsContent>

          {/* Announcements */}
          <TabsContent value="announcements" className="space-y-4">
            {mockAnnouncements.length > 0 ? (
              <div className="space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <Card key={announcement.id} className="p-6 border-l-4 border-l-amber-500">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <p className="text-foreground font-medium">{announcement.message}</p>
                        <p className="text-sm text-muted-foreground mt-1">{announcement.date}</p>
                      </div>
                      <span className="text-xs px-3 py-1 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
                        {announcement.type === "shortage" ? "Shortage" : "Closure"}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No announcements at the moment</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
