"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Megaphone, FileText, Upload, Clock } from "lucide-react"

const mockAnnouncements = [
  { id: 1, title: "Schedule Change", message: "Classes on Monday have been rescheduled", date: "2025-01-07" },
  { id: 2, title: "Building Maintenance", message: "Building C will be closed for maintenance", date: "2025-01-06" },
  { id: 3, title: "Library Extended Hours", message: "Library will be open 24/7 during exams", date: "2025-01-08" },
  { id: 4, title: "Campus Event", message: "Annual tech conference happening this Friday", date: "2025-01-09" },
  { id: 5, title: "WiFi Upgrade", message: "Campus WiFi upgraded to 5G connectivity", date: "2025-01-10" },
]

const mockRequests = [
  { id: 1, document: "Certificate of Enrollment", date: "2025-01-08", status: "Processing" },
  { id: 2, document: "Student Card", date: "2025-01-07", status: "Ready" },
  { id: 3, document: "Attendance Certificate", date: "2025-01-05", status: "Ready" },
]

export default function AdminPage() {
  const [newAnnouncement, setNewAnnouncement] = useState("")
  const [selectedDocument, setSelectedDocument] = useState("certificate")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Administration</h1>
          <p className="text-muted-foreground">View announcements and request documents</p>
        </div>

        <div className="mb-8 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Megaphone className="w-5 h-5" />
            Latest Campus Announcements
          </h3>
          <div className="overflow-x-auto scroll-smooth scrollbar-hide">
            <div className="flex gap-4 pb-4">
              {mockAnnouncements.map((announcement) => (
                <div
                  key={announcement.id}
                  className="flex-shrink-0 w-80 p-4 bg-card border rounded-lg shadow-sm hover:shadow-md transition"
                >
                  <h4 className="font-medium text-foreground mb-2">{announcement.title}</h4>
                  <p className="text-muted-foreground text-sm mb-3">{announcement.message}</p>
                  <p className="text-xs text-muted-foreground">{announcement.date}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Tabs defaultValue="announcements" className="space-y-6">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="announcements">Announcements</TabsTrigger>
            <TabsTrigger value="requests">Document Requests</TabsTrigger>
          </TabsList>

          {/* Announcements */}
          <TabsContent value="announcements" className="space-y-4">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Megaphone className="w-5 h-5" />
                All Announcements
              </h3>
              <div className="space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <Card key={announcement.id} className="p-4 bg-card border">
                    <h4 className="font-medium text-foreground mb-1">{announcement.title}</h4>
                    <p className="text-muted-foreground text-sm mb-2">{announcement.message}</p>
                    <p className="text-xs text-muted-foreground">{announcement.date}</p>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Document Requests */}
          <TabsContent value="requests" className="space-y-4">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Request a Document
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Document Type</label>
                  <select
                    value={selectedDocument}
                    onChange={(e) => setSelectedDocument(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-card text-foreground"
                  >
                    <option value="certificate">Certificate of Enrollment</option>
                    <option value="attendance">Attendance Certificate</option>
                    <option value="card">Student Card</option>
                    <option value="internship">Internship Attestation</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Reason</label>
                  <Textarea placeholder="Why do you need this document?" className="min-h-20" />
                </div>

                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">
                    Upload Supporting File (Optional)
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center cursor-pointer hover:bg-muted transition">
                    <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Drop file or click to upload</p>
                  </div>
                </div>

                <Button className="w-full">Submit Request</Button>
              </div>
            </Card>

            <div className="mt-8">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Your Requests
              </h3>
              <div className="grid gap-4">
                {mockRequests.map((request) => (
                  <Card key={request.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground mb-1">{request.document}</h4>
                        <p className="text-sm text-muted-foreground">Requested on {request.date}</p>
                      </div>
                      <span
                        className={`text-xs px-3 py-1 rounded-full ${
                          request.status === "Ready"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>
                    {request.status === "Ready" && (
                      <Button size="sm" className="mt-4 bg-transparent" variant="outline">
                        Download
                      </Button>
                    )}
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
