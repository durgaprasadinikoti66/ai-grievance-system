"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { ArrowLeft, Search, Filter, FileText, Clock, CheckCircle, AlertTriangle } from "lucide-react"
import Link from "next/link"
import DocumentProcessor from "@/components/document-processor"
import SynopsisGenerator from "@/components/synopsis-generator"

export default function DocumentProcessingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [extractedText, setExtractedText] = useState("")
  const [showSynopsis, setShowSynopsis] = useState(false)

  const processingQueue = [
    {
      id: "DOC001",
      fileName: "complaint_letter.pdf",
      grievanceId: "GRV001234",
      status: "completed",
      confidence: 0.94,
      processedAt: "2 minutes ago",
      category: "Water Supply",
      priority: "High",
    },
    {
      id: "DOC002",
      fileName: "road_repair_request.jpg",
      grievanceId: "GRV001235",
      status: "processing",
      confidence: 0,
      processedAt: "Processing...",
      category: "Public Works",
      priority: "Medium",
    },
    {
      id: "DOC003",
      fileName: "hospital_complaint.docx",
      grievanceId: "GRV001236",
      status: "pending",
      confidence: 0,
      processedAt: "In queue",
      category: "Healthcare",
      priority: "High",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "default"
      case "processing":
        return "secondary"
      case "pending":
        return "outline"
      case "error":
        return "destructive"
      default:
        return "outline"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return CheckCircle
      case "processing":
        return Clock
      case "pending":
        return FileText
      case "error":
        return AlertTriangle
      default:
        return FileText
    }
  }

  const handleDocumentProcessed = (text: string, confidence: number) => {
    setExtractedText(text)
    setShowSynopsis(true)
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/admin-dashboard" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Document Processing Center</h1>
            <p className="text-muted-foreground">OCR and AI-powered document analysis with synopsis generation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Document Upload & Processing */}
          <div className="lg:col-span-2">
            <DocumentProcessor onProcessingComplete={handleDocumentProcessed} />

            {showSynopsis && extractedText && (
              <div className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>AI Synopsis Generation</CardTitle>
                    <CardDescription>Generate structured synopsis from extracted letter content</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <SynopsisGenerator
                      letterContent={extractedText}
                      onSynopsisGenerated={(synopsis) => {
                        console.log("[v0] Synopsis generated:", synopsis)
                      }}
                    />
                  </CardContent>
                </Card>
              </div>
            )}
          </div>

          {/* Processing Queue */}
          <div>
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Processing Queue</CardTitle>
                    <CardDescription>Recent document processing activity</CardDescription>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search documents..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-24">
                      <Filter className="h-4 w-4" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="processing">Processing</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {processingQueue.map((doc) => {
                    const StatusIcon = getStatusIcon(doc.status)
                    return (
                      <div key={doc.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            <StatusIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="font-mono text-xs text-muted-foreground">{doc.id}</span>
                          </div>
                          <Badge variant={getStatusColor(doc.status)}>{doc.status}</Badge>
                        </div>

                        <h4 className="font-medium text-sm mb-1">{doc.fileName}</h4>
                        <p className="text-xs text-muted-foreground mb-2">Grievance: {doc.grievanceId}</p>

                        <div className="flex justify-between items-center text-xs">
                          <div className="flex space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {doc.category}
                            </Badge>
                            <Badge variant={doc.priority === "High" ? "destructive" : "secondary"} className="text-xs">
                              {doc.priority}
                            </Badge>
                          </div>
                          {doc.confidence > 0 && (
                            <span className="text-muted-foreground">
                              {(doc.confidence * 100).toFixed(0)}% confidence
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-muted-foreground mt-2">{doc.processedAt}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* OCR Statistics */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>OCR Statistics</CardTitle>
                <CardDescription>Today's processing metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Documents Processed</span>
                    <span className="font-bold">247</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Average Confidence</span>
                    <span className="font-bold text-green-600">92.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Processing Time</span>
                    <span className="font-bold">1.2s avg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Success Rate</span>
                    <span className="font-bold text-green-600">98.7%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
