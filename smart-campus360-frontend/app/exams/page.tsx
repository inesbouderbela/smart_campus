"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Clock, MapPin, User } from "lucide-react"

const mockExams = [
  { id: 1, subject: "Mathematics", date: "2025-01-15", time: "09:00", room: "A101", teacher: "Dr. Ahmed" },
  { id: 2, subject: "Physics", date: "2025-01-16", time: "14:00", room: "B205", teacher: "Prof. Maria" },
  { id: 3, subject: "Chemistry", date: "2025-01-17", time: "10:30", room: "C103", teacher: "Dr. Hassan" },
  { id: 4, subject: "English", date: "2025-01-18", time: "11:00", room: "D402", teacher: "Ms. Fatima" },
]

const mockResults = [
  { id: 1, subject: "Mathematics", score: 92, date: "2024-12-20" },
  { id: 2, subject: "Physics", score: 87, date: "2024-12-18" },
  { id: 3, subject: "Chemistry", score: 89, date: "2024-12-15" },
]

export default function ExamsPage() {
  const [selectedClass, setSelectedClass] = useState("2A-GL")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Exams Service</h1>
          <p className="text-muted-foreground">View your timetable, results, and class planning</p>
        </div>

        <Tabs defaultValue="timetable" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="timetable">Timetable</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="planning">Class Planning</TabsTrigger>
          </TabsList>

          {/* Timetable */}
          <TabsContent value="timetable" className="space-y-4">
            <div className="mb-6">
              <label className="text-sm font-medium text-foreground mb-2 block">Select Class</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full md:w-48 px-4 py-2 rounded-lg border border-border bg-card text-foreground"
              >
                <option value="2A-GL">2A-GL</option>
                <option value="2B-IA">2B-IA</option>
                <option value="3A-DevOps">3A-DevOps</option>
              </select>
            </div>

            <div className="grid gap-4">
              {mockExams.map((exam) => (
                <Card key={exam.id} className="p-6 border-l-4 border-l-primary hover:shadow-md transition">
                  <div className="grid md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Subject</p>
                      <p className="text-lg font-semibold text-foreground">{exam.subject}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium text-foreground">{exam.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Time</p>
                        <p className="font-medium text-foreground">{exam.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Room</p>
                        <p className="font-medium text-foreground">{exam.room}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Instructor: {exam.teacher}</span>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Results */}
          <TabsContent value="results" className="space-y-4">
            <div className="grid gap-4">
              {mockResults.map((result) => (
                <Card key={result.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-1">{result.subject}</h3>
                      <p className="text-sm text-muted-foreground">Published on {result.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-primary mb-1">{result.score}</div>
                      <p className="text-sm text-muted-foreground">out of 100</p>
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: `${result.score}%` }} />
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Class Planning */}
          <TabsContent value="planning" className="space-y-4">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-foreground mb-4">Weekly Schedule</h3>
              <div className="grid grid-cols-7 gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                  <div key={day} className="text-center">
                    <p className="text-sm font-medium text-foreground mb-2">{day}</p>
                    <div className="bg-primary/20 rounded h-12 flex items-center justify-center">
                      <span className="text-xs text-muted-foreground">Classes</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
