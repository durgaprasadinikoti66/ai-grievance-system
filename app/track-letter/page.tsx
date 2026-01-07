"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Search, FileText, Clock, AlertCircle, User, Calendar, MapPin, Phone, Mail, Brain, Target } from "lucide-react"
import Link from "next/link"

const mockLetterData = {
  id: "LTR-2025-001234",
  title: "Road Repair Request - Main Street",
  status: "In Progress",
  priority: "Medium",
  submittedDate: "2025-01-15",
  lastUpdated: "2025-01-20",
  expectedResolution: "2025-01-30",
  department: "Public Works Department",
  assignedOfficer: "Rajesh Kumar",
  description:
    "The main street in Sector 15 has multiple potholes that need immediate attention. This is causing inconvenience to daily commuters and poses safety risks.",
  submitterInfo: {
    name: "Priya Sharma",
    phone: "+91 98765 43210",
    email: "priya.sharma@email.com",
    address: "Sector 15, Gandhinagar, Gujarat",
  },
  aiAnalysis: {
    category: "Public Works",
    severityScore: 78,
    sentiment: "Concerned",
    keywords: ["road", "repair", "potholes", "safety", "urgent"],
    synopsis: {
      title: "Road Infrastructure - Repair Request",
      summary:
        "Public infrastructure complaint about damaged road conditions with multiple potholes creating safety hazards. High-traffic area near market requiring urgent repair work to prevent accidents and improve commuter safety.",
      urgency: "Medium",
      affectedArea: "Commercial Area",
      estimatedResolution: "7-10 days",
      actionItems: [
        "Verify complaint details and location",
        "Assign to appropriate field officer",
        "Schedule site inspection within 24 hours",
        "Assess road damage extent",
        "Prepare repair cost estimate",
      ],
    },
  },
  timeline: [
    {
      date: "2025-01-15",
      status: "Submitted",
      description: "Letter application submitted successfully",
      officer: "System",
    },
    {
      date: "2025-01-16",
      status: "Acknowledged",
      description: "Letter acknowledged and assigned to Public Works Department",
      officer: "Admin Team",
    },
    {
      date: "2025-01-18",
      status: "Under Review",
      description: "Site inspection scheduled and preliminary assessment completed",
      officer: "Rajesh Kumar",
    },
    {
      date: "2025-01-20",
      status: "In Progress",
      description: "Repair work has been initiated. Expected completion by January 30th",
      officer: "Rajesh Kumar",
    },
  ],
}

const getSeverityColor = (score: number) => {
  if (score >= 80) return "text-red-600"
  if (score >= 60) return "text-orange-600"
  if (score >= 40) return "text-yellow-600"
  return "text-green-600"
}

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "submitted":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
    case "acknowledged":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "under review":
      return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
    case "in progress":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
    case "resolved":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "high":
      return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
    case "medium":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
    case "low":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
  }
}

export default function TrackLetterPage() {
  const [letterId, setLetterId] = useState("")
  const [searchResult, setSearchResult] = useState<typeof mockLetterData | null>(null)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async () => {
    setIsSearching(true)
    // Simulate API call
    setTimeout(() => {
      if (letterId.trim()) {
        setSearchResult(mockLetterData)
      } else {
        setSearchResult(null)
      }
      setIsSearching(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Track Your Letter Application</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Enter your letter ID to check the current status, progress, and AI-generated synopsis
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Search Letter Application
            </CardTitle>
            <CardDescription>Enter your letter ID (e.g., LTR-2025-001234) to track its status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1">
                <Label htmlFor="letter-id">Letter ID</Label>
                <Input
                  id="letter-id"
                  placeholder="Enter your letter ID"
                  value={letterId}
                  onChange={(e) => setLetterId(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleSearch} disabled={isSearching} className="min-w-[100px]">
                  {isSearching ? "Searching..." : "Search"}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchResult && (
          <div className="space-y-6">
            {/* Letter Overview */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl">{searchResult.title}</CardTitle>
                    <CardDescription className="mt-1">ID: {searchResult.id}</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={getStatusColor(searchResult.status)}>{searchResult.status}</Badge>
                    <Badge className={getPriorityColor(searchResult.priority)}>{searchResult.priority} Priority</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">Submitted</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(searchResult.submittedDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">Expected Resolution</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(searchResult.expectedResolution).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-gray-500" />
                    <div>
                      <p className="text-sm font-medium">Assigned Officer</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{searchResult.assignedOfficer}</p>
                    </div>
                  </div>
                </div>

                <Separator className="my-4" />

                <div>
                  <h4 className="font-medium mb-2">Letter Content</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{searchResult.description}</p>
                </div>
              </CardContent>
            </Card>

            {searchResult.aiAnalysis && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5 text-primary" />
                    AI Synopsis & Analysis
                  </CardTitle>
                  <CardDescription>
                    AI-generated synopsis and structured summary of your letter application
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* AI Metrics */}
                    <div className="space-y-4">
                      <h4 className="font-medium flex items-center gap-2">
                        <Target className="h-4 w-4" />
                        Analysis Metrics
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Severity Score</p>
                          <p className={`font-medium ${getSeverityColor(searchResult.aiAnalysis.severityScore)}`}>
                            {searchResult.aiAnalysis.severityScore}/100
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Sentiment</p>
                          <p className="font-medium">{searchResult.aiAnalysis.sentiment}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Category</p>
                          <Badge variant="outline">{searchResult.aiAnalysis.category}</Badge>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-2">Key Terms</p>
                        <div className="flex flex-wrap gap-1">
                          {searchResult.aiAnalysis.keywords.map((keyword, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Synopsis */}
                    <div className="space-y-4">
                      <h4 className="font-medium">AI-Generated Synopsis</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-muted-foreground">Title</p>
                          <p className="font-medium">{searchResult.aiAnalysis.synopsis.title}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Summary</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {searchResult.aiAnalysis.synopsis.summary}
                          </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Urgency</p>
                            <Badge
                              variant={
                                searchResult.aiAnalysis.synopsis.urgency === "High" ? "destructive" : "secondary"
                              }
                            >
                              {searchResult.aiAnalysis.synopsis.urgency}
                            </Badge>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Affected Area</p>
                            <p className="text-sm font-medium">{searchResult.aiAnalysis.synopsis.affectedArea}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div>
                    <h4 className="font-medium mb-3">Recommended Actions</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {searchResult.aiAnalysis.synopsis.actionItems.map((action, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span className="text-sm">{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Progress Timeline</CardTitle>
                <CardDescription>Track the progress of your letter application processing</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {searchResult.timeline.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            index === searchResult.timeline.length - 1 ? "bg-blue-600" : "bg-green-600"
                          }`}
                        />
                        {index < searchResult.timeline.length - 1 && (
                          <div className="w-px h-8 bg-gray-300 dark:bg-gray-600 mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <Badge className={getStatusColor(item.status)} variant="secondary">
                            {item.status}
                          </Badge>
                          <span className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{item.description}</p>
                        <p className="text-xs text-gray-500">Updated by: {item.officer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.submitterInfo.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.submitterInfo.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.submitterInfo.email}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.submitterInfo.address}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Department Contact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.department}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">{searchResult.assignedOfficer}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">+91 79 2325 4567</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span className="text-sm">publicworks@gujarat.gov.in</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Action Buttons */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Download Status Report
                  </Button>
                  <Button variant="outline" className="flex-1 bg-transparent">
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Report an Issue
                  </Button>
                  <Link href="/submit-letter" className="flex-1">
                    <Button className="w-full">Submit New Letter</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Help Section */}
        {!searchResult && (
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
              <CardDescription>
                If you're having trouble finding your letter application or need assistance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Contact Support</h4>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>Helpline: 1800-123-4567</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>support@cmgujarat.gov.in</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Office Hours</h4>
                  <div className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 1:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
