"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, BarChart3, Shield, Clock, CheckCircle, Search } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const stats = [
    { label: "Total Letters", value: "2,847", icon: FileText, color: "text-blue-600" },
    { label: "Processed Today", value: "156", icon: CheckCircle, color: "text-green-600" },
    { label: "Pending Review", value: "423", icon: Clock, color: "text-orange-600" },
    { label: "Active Departments", value: "28", icon: Users, color: "text-purple-600" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <h1 className="text-xl font-bold text-foreground">CM Gujarat</h1>
                  <p className="text-sm text-muted-foreground">Letter Application System</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={toggleDarkMode}>
                {darkMode ? "☀️" : "🌙"}
              </Button>
              <Link href="/login">
                <Button>Login</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            AI-Powered Letter Processing
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto text-pretty">
            Streamlining citizen letter applications with intelligent document processing, automated synopsis
            generation, and real-time monitoring for the Chief Minister's Office of Gujarat.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/submit-letter">
              <Button size="lg" className="w-full sm:w-auto">
                Submit Letter
              </Button>
            </Link>
            <Link href="/track-letter">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-transparent">
                <Search className="h-4 w-4 mr-2" />
                Track Status
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardHeader className="pb-2">
                  <div className="flex justify-center mb-2">
                    <stat.icon className={`h-8 w-8 ${stat.color}`} />
                  </div>
                  <CardTitle className="text-3xl font-bold">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">System Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <FileText className="h-10 w-10 text-blue-600 mb-4" />
                <CardTitle>Document Digitization</CardTitle>
                <CardDescription>
                  Advanced OCR technology converts physical documents to digital format with 99% accuracy
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-green-600 mb-4" />
                <CardTitle>AI Synopsis Generation</CardTitle>
                <CardDescription>
                  Intelligent synopsis creation and priority assignment based on letter content analysis
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <Users className="h-10 w-10 text-purple-600 mb-4" />
                <CardTitle>Smart Routing</CardTitle>
                <CardDescription>
                  Automated assignment to relevant departments based on letter type and urgency
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Language Support */}
      <section className="py-12 px-4 bg-muted/50">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-6 text-foreground">Multi-Language Support</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="secondary" className="text-lg py-2 px-4">
              English
            </Badge>
            <Badge variant="secondary" className="text-lg py-2 px-4">
              ગુજરાતી
            </Badge>
            <Badge variant="secondary" className="text-lg py-2 px-4">
              हिंदी
            </Badge>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">© 2025 Government of Gujarat. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
