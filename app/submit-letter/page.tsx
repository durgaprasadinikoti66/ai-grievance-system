"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import DocumentProcessor from "@/components/document-processor"
import SynopsisGenerator from "@/components/synopsis-generator"
import AIAnalysisEngine from "@/components/ai-analysis-engine"

export default function SubmitLetterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    category: "",
    subject: "",
    description: "",
    language: "english",
  })
  const [submitted, setSubmitted] = useState(false)
  const [letterId, setLetterId] = useState("")
  const [extractedText, setExtractedText] = useState("")
  const [synopsis, setSynopsis] = useState(null)
  const [showAnalysis, setShowAnalysis] = useState(false)
  const [currentStep, setCurrentStep] = useState(1) // 1: Form, 2: Documents, 3: Synopsis, 4: Analysis

  const categories = [
    "Public Works",
    "Healthcare",
    "Education",
    "Water Supply",
    "Electricity",
    "Transportation",
    "Revenue",
    "Police",
    "Other",
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleDocumentProcessed = (text: string, confidence: number) => {
    setExtractedText(text)
    // Auto-populate form fields based on extracted text
    if (text.includes("water")) {
      setFormData((prev) => ({ ...prev, category: "water-supply" }))
    } else if (text.includes("road") || text.includes("repair")) {
      setFormData((prev) => ({ ...prev, category: "public-works" }))
    }

    // Extract subject if possible
    const lines = text.split("\n")
    const subjectLine = lines.find((line) => line.includes("Subject:"))
    if (subjectLine) {
      const subject = subjectLine.replace("Subject:", "").trim()
      setFormData((prev) => ({ ...prev, subject }))
    }

    setCurrentStep(3)
  }

  const handleSynopsisGenerated = (generatedSynopsis) => {
    setSynopsis(generatedSynopsis)
    setCurrentStep(4)
    setShowAnalysis(true)
  }

  const handleAnalysisComplete = (analysis) => {
    console.log("[v0] AI Synopsis completed:", analysis)
    // Auto-populate additional form fields based on AI analysis
    if (analysis.suggestedDepartment) {
      setFormData((prev) => ({
        ...prev,
        description: prev.description + `\n\nAI Synopsis: ${analysis.category} - ${analysis.priority} priority`,
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Mock submission
    const id = "LTR" + Math.random().toString(36).substr(2, 9).toUpperCase()
    setLetterId(id)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center py-16">
            <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">Letter Application Submitted Successfully</h1>
            <p className="text-muted-foreground mb-6">
              Your letter application has been received and is being processed by our AI system.
            </p>
            <Card className="text-left">
              <CardHeader>
                <CardTitle>Letter Application Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p>
                    <strong>Letter ID:</strong> {letterId}
                  </p>
                  <p>
                    <strong>Status:</strong> <Badge variant="secondary">Under AI Synopsis</Badge>
                  </p>
                  <p>
                    <strong>Expected Response:</strong> 7-10 working days
                  </p>
                  {extractedText && (
                    <p>
                      <strong>Documents:</strong> <Badge variant="outline">OCR Processed</Badge>
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
            <div className="mt-6 space-x-4">
              <Link href={`/track-letter?id=${letterId}`}>
                <Button>Track Status</Button>
              </Link>
              <Link href="/">
                <Button variant="outline">Back to Home</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Submit Letter Application</h1>
            <p className="text-muted-foreground">
              Submit your letter with AI-powered processing and synopsis generation
            </p>
          </div>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[
              { step: 1, label: "Form Details" },
              { step: 2, label: "Documents" },
              { step: 3, label: "Synopsis" },
              { step: 4, label: "AI Synopsis" },
            ].map(({ step, label }) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    currentStep >= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step}
                </div>
                <span className={`ml-2 text-sm ${currentStep >= step ? "text-foreground" : "text-muted-foreground"}`}>
                  {label}
                </span>
                {step < 4 && <div className="w-8 h-px bg-border ml-4" />}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Document Upload Section */}
            <div>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle>Document Upload (Optional)</CardTitle>
                  <CardDescription>
                    Upload your letter document for automatic text extraction and synopsis generation
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DocumentProcessor onProcessingComplete={handleDocumentProcessed} />
                  {extractedText && (
                    <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                      <p className="text-sm font-medium text-green-900 dark:text-green-100 mb-2">
                        ✓ Letter document processed successfully
                      </p>
                      <p className="text-xs text-green-700 dark:text-green-300">
                        Form fields have been auto-populated. Synopsis generation available below.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {currentStep >= 3 && extractedText && (
                <Card className="mb-6">
                  <CardHeader>
                    <CardTitle>AI Synopsis Generation</CardTitle>
                    <CardDescription>Generate structured synopsis from your letter content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SynopsisGenerator letterContent={extractedText} onSynopsisGenerated={handleSynopsisGenerated} />
                  </CardContent>
                </Card>
              )}

              {currentStep >= 4 && showAnalysis && (
                <Card>
                  <CardHeader>
                    <CardTitle>AI Synopsis & Classification</CardTitle>
                    <CardDescription>Advanced AI synopsis of your letter application</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <AIAnalysisEngine grievanceText={extractedText} onAnalysisComplete={handleAnalysisComplete} />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Form Section */}
            <div className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Please provide your contact details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="language">Preferred Language</Label>
                      <Select value={formData.language} onValueChange={(value) => handleInputChange("language", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="english">English</SelectItem>
                          <SelectItem value="gujarati">ગુજરાતી</SelectItem>
                          <SelectItem value="hindi">हिंदी</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      placeholder="Enter your complete address"
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Letter Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Letter Application Details</CardTitle>
                  <CardDescription>Describe your letter application in detail</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="category">Category *</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleInputChange("category", value)}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category.toLowerCase().replace(" ", "-")}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange("subject", e.target.value)}
                        placeholder="Brief subject of your letter application"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Letter Content *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Provide detailed content of your letter application..."
                      rows={6}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {synopsis && (
                <Card>
                  <CardHeader>
                    <CardTitle>Generated Synopsis Summary</CardTitle>
                    <CardDescription>AI-generated summary of your letter application</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <Label className="text-sm font-medium">Title</Label>
                        <p className="text-sm text-muted-foreground">{synopsis.title}</p>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Category</Label>
                        <Badge variant="outline">{synopsis.issueDetails.category}</Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Priority</Label>
                        <Badge variant={synopsis.issueDetails.urgency === "Critical" ? "destructive" : "secondary"}>
                          {synopsis.issueDetails.urgency}
                        </Badge>
                      </div>
                      <div>
                        <Label className="text-sm font-medium">Suggested Department</Label>
                        <p className="text-sm text-muted-foreground">{synopsis.departmentSuggestion}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              <Button type="submit" className="w-full" size="lg">
                Submit Letter Application
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
