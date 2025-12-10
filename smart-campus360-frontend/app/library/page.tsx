"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, BookOpen, Download } from "lucide-react"

// ... (Types Book, Reservation, WaitlistEntry inchangés) ...

type Book = {
    id: number
    title: string
    author: string
    available: number
    type: "pdf" | "physique"
    url?: string
}

type Reservation = {
    id: number
    book: string
    date: string
    status: string
}

type WaitlistEntry = {
    id: number
    book: string
    date: string
    status: string
}


export default function LibraryPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [books, setBooks] = useState<Book[]>([])
  const [reservations, setReservations] = useState<Reservation[]>([])
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([])
  const [user, setUser] = useState<{ id: number; name: string } | null>(null)
  const [error, setError] = useState<string | null>(null) // Ajout de l'état d'erreur

  const API_GATEWAY = "http://localhost:8000/api/library"

  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) setUser(JSON.parse(storedUser))

    // Fonction pour charger les livres
    const loadBooks = async () => {
        setError(null)
        try {
            const res = await fetch(API_GATEWAY)
            
            if (!res.ok) {
                // Tenter de lire le JSON en cas d'erreur (si le Gateway est bien corrigé)
                const errorData = await res.json().catch(() => ({ message: `Server error: ${res.status}` }))
                throw new Error(errorData.message || `Failed to fetch books: ${res.status}`)
            }

            const data: Book[] = await res.json()
            setBooks(data)
        } catch (err: any) {
            console.error("Fetch Books Error:", err)
            // Afficher l'erreur retournée par le Gateway (503 Service Library non disponible)
            setError(err.message || "Could not connect to library service.")
        }
    }

    loadBooks()
  }, [])

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleReserve = async (book: Book) => {
    if (!user) return alert("Please login first")

    try {
      // Correction de la syntaxe de la template string: utiliser ` pour délimiter
      const res = await fetch(`${API_GATEWAY}/${book.id}/reserve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: user.id }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || "Reservation failed")

      if (book.type === "pdf") {
        setReservations((prev) => [
          ...prev,
          { id: book.id, book: book.title, date: new Date().toISOString().split("T")[0], status: "Approved" }, // Status 'approved'
        ])
      } else {
        setWaitlist((prev) => [
          ...prev,
          { id: book.id, book: book.title, date: new Date().toISOString().split("T")[0], status: "Waiting" },
        ])
      }

      alert(data.message)
    } catch (err: any) {
      console.error(err)
      alert(err.message || "Error during reservation")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Library Service</h1>
          <p className="text-muted-foreground">Browse books, make reservations, and manage your downloads</p>
        </div>

        {/* Affichage de l'erreur du service (corrigé) */}
        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <Tabs defaultValue="books" className="space-y-6">
          {/* ... (TabsList inchangé) ... */}
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="books">Books Catalog</TabsTrigger>
            <TabsTrigger value="reservations">My Reservations</TabsTrigger>
            <TabsTrigger value="waitlist">My Waitlist</TabsTrigger>
            <TabsTrigger value="pdf">PDF Requests</TabsTrigger>
          </TabsList>

          {/* Books Catalog */}
          <TabsContent value="books" className="space-y-4">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-3 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search books by title or author..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="grid gap-4">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="p-6 hover:shadow-md transition">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <h3 className="text-lg font-semibold text-foreground">{book.title}</h3>
                      </div>
                      <p className="text-muted-foreground mb-2">by {book.author}</p>
                      {/* Correction de la template string: utiliser ` pour l'interpolation et $ pour les variables */}
                      <span
                        className={`text-sm px-3 py-1 rounded-full ${                          
                            book.available
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {book.type === "pdf" ? "PDF" : "Physique"}
                      </span>
                    </div>
                    <Button
                      variant={book.type === "pdf" ? "default" : "outline"}
                      onClick={() => handleReserve(book)}
                    >
                      {book.type === "pdf" ? "Reserve" : "Join Waitlist"}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          {/* ... (Autres TabsContent inchangés) ... */}
          <TabsContent value="reservations" className="space-y-4">
            {reservations.length > 0 ? (
              <div className="grid gap-4">
                {reservations.map((resv) => (
                  <Card key={resv.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-1">{resv.book}</h3>
                        <p className="text-muted-foreground text-sm">Expected: {resv.date}</p>
                        <span className="text-sm px-3 py-1 rounded-full mt-2 inline-block bg-emerald-100 text-emerald-800">{resv.status}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No active reservations</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="waitlist" className="space-y-4">
            {waitlist.length > 0 ? (
              <div className="grid gap-4">
                {waitlist.map((entry) => (
                  <Card key={entry.id} className="p-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{entry.book}</h3>
                      <p className="text-muted-foreground text-sm">Added: {entry.date}</p>
                      <span className="text-sm px-3 py-1 rounded-full mt-2 inline-block bg-amber-100 text-amber-800">{entry.status}</span>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center">
                <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No books in waitlist</p>
              </Card>
            )}
          </TabsContent>

         <TabsContent value="pdf" className="space-y-4">
            <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <div className="flex items-start gap-4">
                <Download className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">Request Digital Copy</h3>
                  <p className="text-muted-foreground text-sm mb-4">Request a PDF version of available books for your studies</p>
                  <Button className="w-full sm:w-auto" onClick={() => alert("PDF request sent!")}>
                    Submit PDF Request
                  </Button>
                </div>
              </div>
            </Card> 
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}