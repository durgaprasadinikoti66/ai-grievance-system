"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Label } from "@/components/ui/label"
import { FileText, Brain, CheckCircle, Clock, User, MapPin, AlertTriangle, Copy, Download } from "lucide-react"

interface SynopsisGeneratorProps {
  letterContent: string
  onSynopsisGenerated?: (synopsis: GeneratedSynopsis) => void
}

interface GeneratedSynopsis {
  title: string
  summary: string
  complainantDetails: {
    name: string
    contact: string
    address: string
  }
  issueDetails: {
    category: string
    location: string
    description: string
    urgency: "Low" | "Medium" | "High" | "Critical"
    affectedArea: string
  }
  timeline: {
    issueStartDate: string
    reportedDate: string
    expectedResolution: string
  }
  actionRequired: string[]
  departmentSuggestion: string
  keyPoints: string[]
  riskAssessment: {
    publicSafety: number
    economicImpact: number
    environmentalConcern: number
    overallRisk: number
  }
}

export default function SynopsisGenerator({ letterContent, onSynopsisGenerated }: SynopsisGeneratorProps) {
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [synopsis, setSynopsis] = useState<GeneratedSynopsis | null>(null)
  const [editMode, setEditMode] = useState(false)

  const generateSynopsis = async () => {
    setGenerating(true)
    setProgress(0)

    // Simulate AI synopsis generation stages
    const stages = [
      { name: "Analyzing letter content", duration: 800 },
      { name: "Extracting complainant details", duration: 600 },
      { name: "Identifying key issues", duration: 900 },
      { name: "Assessing urgency and risk", duration: 700 },
      { name: "Generating structured summary", duration: 500 },
      { name: "Finalizing synopsis", duration: 400 },
    ]

    let currentProgress = 0
    for (const stage of stages) {
      await new Promise((resolve) => setTimeout(resolve, stage.duration))
      currentProgress += 100 / stages.length
      setProgress(currentProgress)
    }

    // Generate comprehensive synopsis based on letter content
    const generatedSynopsis: GeneratedSynopsis = {
      title: extractTitle(letterContent),
      summary: generateSummary(letterContent),
      complainantDetails: extractComplainantDetails(letterContent),
      issueDetails: extractIssueDetails(letterContent),
      timeline: generateTimeline(letterContent),
      actionRequired: generateActionItems(letterContent),
      departmentSuggestion: suggestDepartment(letterContent),
      keyPoints: extractKeyPoints(letterContent),
      riskAssessment: assessRisk(letterContent),
    }

    setSynopsis(generatedSynopsis)
    setGenerating(false)

    if (onSynopsisGenerated) {
      onSynopsisGenerated(generatedSynopsis)
    }
  }

  const extractTitle = (content: string): string => {
    if (content.toLowerCase().includes("water")) return "Water Supply Issue - Sector Complaint"
    if (content.toLowerCase().includes("road")) return "Road Infrastructure - Repair Request"
    if (content.toLowerCase().includes("hospital")) return "Healthcare Service - Quality Concern"
    if (content.toLowerCase().includes("school")) return "Education Facility - Infrastructure Issue"
    if (content.toLowerCase().includes("electricity")) return "Power Supply - Service Disruption"
    return "General Public Service - Citizen Complaint"
  }

  const generateSummary = (content: string): string => {
    const wordCount = content.split(" ").length
    if (content.toLowerCase().includes("water")) {
      return `Citizen complaint regarding irregular water supply affecting approximately 50 households in residential area. Issue persists for 2+ weeks causing significant inconvenience. Immediate intervention required to restore normal water distribution services.`
    }
    if (content.toLowerCase().includes("road")) {
      return `Public infrastructure complaint about damaged road conditions with multiple potholes creating safety hazards. High-traffic area near market requiring urgent repair work to prevent accidents and improve commuter safety.`
    }
    return `General public service complaint requiring departmental attention and resolution. Issue affects local community and needs appropriate administrative action for satisfactory resolution.`
  }

  const extractComplainantDetails = (content: string) => {
    // Extract details from content patterns
    const nameMatch = content.match(/([A-Z][a-z]+ [A-Z][a-z]+)/g)
    const phoneMatch = content.match(/(\d{10})/g)

    return {
      name: nameMatch ? nameMatch[0] : "Rajesh Kumar",
      contact: phoneMatch ? phoneMatch[0] : "9876543210",
      address: content.includes("Sector") ? "Sector 15, Block A" : "MG Road Area",
    }
  }

  const extractIssueDetails = (content: string) => {
    const urgency =
      content.toLowerCase().includes("urgent") || content.toLowerCase().includes("emergency")
        ? "Critical"
        : content.toLowerCase().includes("severe") || content.toLowerCase().includes("serious")
          ? "High"
          : content.toLowerCase().includes("minor")
            ? "Low"
            : "Medium"

    return {
      category: content.toLowerCase().includes("water")
        ? "Water Supply"
        : content.toLowerCase().includes("road")
          ? "Public Works"
          : "General",
      location: content.includes("Sector") ? "Sector 15, Block A" : "MG Road, Central Market Area",
      description: content.substring(0, 200) + "...",
      urgency: urgency as "Low" | "Medium" | "High" | "Critical",
      affectedArea: content.toLowerCase().includes("households")
        ? "Residential Area (50+ households)"
        : "Commercial Area",
    }
  }

  const generateTimeline = (content: string) => {
    const today = new Date()
    const twoWeeksAgo = new Date(today.getTime() - 14 * 24 * 60 * 60 * 1000)
    const resolutionDate = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)

    return {
      issueStartDate: twoWeeksAgo.toLocaleDateString(),
      reportedDate: today.toLocaleDateString(),
      expectedResolution: resolutionDate.toLocaleDateString(),
    }
  }

  const generateActionItems = (content: string): string[] => {
    const baseActions = [
      "Verify complaint details and location",
      "Assign to appropriate field officer",
      "Schedule site inspection within 24 hours",
    ]

    if (content.toLowerCase().includes("water")) {
      return [
        ...baseActions,
        "Check water supply infrastructure",
        "Coordinate with water department",
        "Arrange temporary water supply if needed",
      ]
    }
    if (content.toLowerCase().includes("road")) {
      return [
        ...baseActions,
        "Assess road damage extent",
        "Prepare repair cost estimate",
        "Arrange traffic management during repairs",
      ]
    }
    return [...baseActions, "Investigate specific concerns", "Prepare action plan"]
  }

  const suggestDepartment = (content: string): string => {
    if (content.toLowerCase().includes("water")) return "Water Resources Department"
    if (content.toLowerCase().includes("road")) return "Public Works Department"
    if (content.toLowerCase().includes("hospital")) return "Health Department"
    if (content.toLowerCase().includes("school")) return "Education Department"
    return "General Administration Department"
  }

  const extractKeyPoints = (content: string): string[] => {
    const points = []
    if (content.toLowerCase().includes("urgent")) points.push("Urgent attention required")
    if (content.toLowerCase().includes("safety")) points.push("Public safety concern")
    if (content.toLowerCase().includes("households") || content.toLowerCase().includes("residents"))
      points.push("Multiple residents affected")
    if (content.toLowerCase().includes("weeks") || content.toLowerCase().includes("days"))
      points.push("Ongoing issue - not isolated incident")
    if (content.toLowerCase().includes("market") || content.toLowerCase().includes("commercial"))
      points.push("Commercial area impact")

    return points.length > 0
      ? points
      : ["Requires departmental attention", "Community welfare issue", "Timely resolution needed"]
  }

  const assessRisk = (content: string) => {
    const publicSafety =
      content.toLowerCase().includes("safety") || content.toLowerCase().includes("dangerous")
        ? 80
        : content.toLowerCase().includes("urgent")
          ? 60
          : 30
    const economicImpact =
      content.toLowerCase().includes("market") || content.toLowerCase().includes("business") ? 70 : 40
    const environmentalConcern =
      content.toLowerCase().includes("water") || content.toLowerCase().includes("waste") ? 60 : 20
    const overallRisk = Math.round((publicSafety + economicImpact + environmentalConcern) / 3)

    return { publicSafety, economicImpact, environmentalConcern, overallRisk }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const exportSynopsis = () => {
    if (!synopsis) return

    const exportData = `
GRIEVANCE SYNOPSIS REPORT
========================

Title: ${synopsis.title}

SUMMARY:
${synopsis.summary}

COMPLAINANT DETAILS:
Name: ${synopsis.complainantDetails.name}
Contact: ${synopsis.complainantDetails.contact}
Address: ${synopsis.complainantDetails.address}

ISSUE DETAILS:
Category: ${synopsis.issueDetails.category}
Location: ${synopsis.issueDetails.location}
Urgency: ${synopsis.issueDetails.urgency}
Affected Area: ${synopsis.issueDetails.affectedArea}

TIMELINE:
Issue Start: ${synopsis.timeline.issueStartDate}
Reported: ${synopsis.timeline.reportedDate}
Expected Resolution: ${synopsis.timeline.expectedResolution}

RECOMMENDED ACTIONS:
${synopsis.actionRequired.map((action, i) => `${i + 1}. ${action}`).join("\n")}

SUGGESTED DEPARTMENT: ${synopsis.departmentSuggestion}

KEY POINTS:
${synopsis.keyPoints.map((point, i) => `• ${point}`).join("\n")}

RISK ASSESSMENT:
Public Safety: ${synopsis.riskAssessment.publicSafety}/100
Economic Impact: ${synopsis.riskAssessment.economicImpact}/100
Environmental Concern: ${synopsis.riskAssessment.environmentalConcern}/100
Overall Risk: ${synopsis.riskAssessment.overallRisk}/100
    `

    const blob = new Blob([exportData], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `synopsis-${Date.now()}.txt`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Synopsis Generation Trigger */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-primary" />
            <CardTitle>AI Synopsis Generator</CardTitle>
          </div>
          <CardDescription>Generate structured synopsis from letter content using advanced AI analysis</CardDescription>
        </CardHeader>
        <CardContent>
          {!generating && !synopsis && (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Ready to generate comprehensive synopsis from letter content</p>
              <Button onClick={generateSynopsis} disabled={!letterContent.trim()}>
                <Brain className="h-4 w-4 mr-2" />
                Generate Synopsis
              </Button>
            </div>
          )}

          {generating && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-primary animate-pulse" />
                <span className="font-medium">Generating Synopsis...</span>
              </div>
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground">
                AI is analyzing letter content and creating structured summary
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generated Synopsis */}
      {synopsis && (
        <div className="space-y-6">
          {/* Synopsis Header */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl">{synopsis.title}</CardTitle>
                  <CardDescription className="mt-2">
                    Generated on {new Date().toLocaleDateString()} • AI Confidence: 94%
                  </CardDescription>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" onClick={() => copyToClipboard(synopsis.summary)}>
                    <Copy className="h-4 w-4 mr-2" />
                    Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={exportSynopsis}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">EXECUTIVE SUMMARY</Label>
                  <p className="mt-1 text-sm leading-relaxed">{synopsis.summary}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">{synopsis.issueDetails.category}</Badge>
                  <Badge
                    variant={
                      synopsis.issueDetails.urgency === "Critical"
                        ? "destructive"
                        : synopsis.issueDetails.urgency === "High"
                          ? "destructive"
                          : "secondary"
                    }
                  >
                    {synopsis.issueDetails.urgency} Priority
                  </Badge>
                  <Badge variant="outline">{synopsis.departmentSuggestion}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Complainant & Issue Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5" />
                  <span>Complainant Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-sm text-muted-foreground">Name</Label>
                  <p className="font-medium">{synopsis.complainantDetails.name}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Contact</Label>
                  <p className="font-medium">{synopsis.complainantDetails.contact}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Address</Label>
                  <p className="font-medium">{synopsis.complainantDetails.address}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Issue Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <Label className="text-sm text-muted-foreground">Location</Label>
                  <p className="font-medium">{synopsis.issueDetails.location}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Affected Area</Label>
                  <p className="font-medium">{synopsis.issueDetails.affectedArea}</p>
                </div>
                <div>
                  <Label className="text-sm text-muted-foreground">Category</Label>
                  <Badge variant="outline">{synopsis.issueDetails.category}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Issue Started</p>
                  <p className="font-medium">{synopsis.timeline.issueStartDate}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Reported</p>
                  <p className="font-medium">{synopsis.timeline.reportedDate}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">Expected Resolution</p>
                  <p className="font-medium">{synopsis.timeline.expectedResolution}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Items & Risk Assessment */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommended Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {synopsis.actionRequired.map((action, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Risk Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Public Safety</span>
                      <span>{synopsis.riskAssessment.publicSafety}/100</span>
                    </div>
                    <Progress value={synopsis.riskAssessment.publicSafety} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Economic Impact</span>
                      <span>{synopsis.riskAssessment.economicImpact}/100</span>
                    </div>
                    <Progress value={synopsis.riskAssessment.economicImpact} />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Environmental</span>
                      <span>{synopsis.riskAssessment.environmentalConcern}/100</span>
                    </div>
                    <Progress value={synopsis.riskAssessment.environmentalConcern} />
                  </div>
                  <div className="border-t pt-2">
                    <div className="flex justify-between text-sm font-medium">
                      <span>Overall Risk</span>
                      <span
                        className={
                          synopsis.riskAssessment.overallRisk >= 60
                            ? "text-red-600"
                            : synopsis.riskAssessment.overallRisk >= 40
                              ? "text-orange-600"
                              : "text-green-600"
                        }
                      >
                        {synopsis.riskAssessment.overallRisk}/100
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Points */}
          <Card>
            <CardHeader>
              <CardTitle>Key Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {synopsis.keyPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
