"use client"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, AlertTriangle, Info, AlertCircle } from "lucide-react"

const mockNotifications = [
  {
    id: 1,
    title: "Book Ready",
    message: 'Your reserved book "Clean Code" is ready for pickup',
    type: "info",
    date: "2025-01-08 14:30",
  },
  {
    id: 2,
    title: "Exam Results Published",
    message: "Your exam results for Mathematics have been published",
    type: "info",
    date: "2025-01-08 10:15",
  },
  {
    id: 3,
    title: "Cafeteria Update",
    message: "Special menu available today: Grilled Salmon",
    type: "info",
    date: "2025-01-08 09:00",
  },
]

const mockAlerts = [
  {
    id: 1,
    title: "Security Alert",
    message: "Enhanced security protocols in effect",
    type: "warning",
    date: "2025-01-07 16:45",
  },
  {
    id: 2,
    title: "Weather Warning",
    message: "Heavy rain expected this evening",
    type: "warning",
    date: "2025-01-07 15:20",
  },
  {
    id: 3,
    title: "Campus Closure",
    message: "Building A will be closed tomorrow for maintenance",
    type: "warning",
    date: "2025-01-07 12:00",
  },
]

const mockEmergency = [
  {
    id: 1,
    title: "Fire Drill",
    message: "Fire drill scheduled for tomorrow at 10:00 AM",
    type: "urgent",
    date: "2025-01-07 08:00",
  },
]

export default function AlertsPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case "info":
        return <Info className="w-5 h-5" />
      case "warning":
        return <AlertCircle className="w-5 h-5" />
      case "urgent":
        return <AlertTriangle className="w-5 h-5" />
      default:
        return <Bell className="w-5 h-5" />
    }
  }

  const getColor = (type: string) => {
    switch (type) {
      case "info":
        return "border-l-blue-500 bg-blue-50/50 dark:bg-blue-950/20"
      case "warning":
        return "border-l-amber-500 bg-amber-50/50 dark:bg-amber-950/20"
      case "urgent":
        return "border-l-rose-500 bg-rose-50/50 dark:bg-rose-950/20"
      default:
        return "border-l-primary"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Alerts & Notifications</h1>
          <p className="text-muted-foreground">Stay informed with campus updates and alerts</p>
        </div>

        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="emergency">Emergency</TabsTrigger>
          </TabsList>

          {/* Notifications */}
          <TabsContent value="notifications" className="space-y-4">
            <div className="space-y-3">
              {mockNotifications.map((notif) => (
                <Card key={notif.id} className={`p-6 border-l-4 ${getColor(notif.type)} hover:shadow-md transition`}>
                  <div className="flex items-start gap-4">
                    <div className="text-blue-600 dark:text-blue-400 mt-1">{getIcon(notif.type)}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{notif.title}</h3>
                      <p className="text-muted-foreground text-sm mb-2">{notif.message}</p>
                      <p className="text-xs text-muted-foreground">{notif.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Alerts */}
          <TabsContent value="alerts" className="space-y-4">
            <div className="space-y-3">
              {mockAlerts.map((alert) => (
                <Card key={alert.id} className={`p-6 border-l-4 ${getColor(alert.type)} hover:shadow-md transition`}>
                  <div className="flex items-start gap-4">
                    <div className="text-amber-600 dark:text-amber-400 mt-1">{getIcon(alert.type)}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{alert.title}</h3>
                      <p className="text-muted-foreground text-sm mb-2">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">{alert.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Emergency */}
          <TabsContent value="emergency" className="space-y-4">
            <div className="space-y-3">
              {mockEmergency.map((emergency) => (
                <Card
                  key={emergency.id}
                  className={`p-6 border-l-4 ${getColor(emergency.type)} hover:shadow-md transition`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-rose-600 dark:text-rose-400 mt-1">{getIcon(emergency.type)}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-1">{emergency.title}</h3>
                      <p className="text-muted-foreground text-sm mb-2">{emergency.message}</p>
                      <p className="text-xs text-muted-foreground">{emergency.date}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
