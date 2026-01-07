"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Brain, Target, AlertTriangle, Clock, CheckCircle, TrendingUp, Users, MapPin } from "lucide-react"

interface AIAnalysisProps {
  grievanceText: string
  onAnalysisComplete?: (analysis: AIAnalysisResult) => void
}

interface AIAnalysisResult {
  category: string
  priority: "Low" | "Medium" | "High" | "Critical"
  sentiment: "Positive" | "Neutral" | "Negative" | "Urgent"
  severityScore: number
  suggestedDepartment: string
  estimatedResolutionTime: string
  keywords: string[]
  similarCases: number
  actionItems: string[]
  location?: string
  affectedPopulation?: number
}

export default function AIAnalysisEngine({ grievanceText, onAnalysisComplete }: AIAnalysisProps) {
  const [analyzing, setAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null)

  const extractKeywords = (text: string): string[] => {
    const commonKeywords = [
      "water",
      "supply",
      "road",
      "repair",
      "hospital",
      "school",
      "electricity",
      "drainage",
      "waste",
      "transport",
    ]
    return commonKeywords.filter((keyword) => text.toLowerCase().includes(keyword)).slice(0, 5)
  }

  const extractLocation = (text: string): string | undefined => {
    const locationPatterns = ["sector", "block", "road", "area", "locality", "district"]
    for (const pattern of locationPatterns) {
      const regex = new RegExp(`${pattern}\\s+\\w+`, "i")
      const match = text.match(regex)
      if (match) return match[0]
    }
    return undefined
  }

  const generateActionItems = (text: string): string[] => {
    const baseActions = ["Verify complaint details", "Assign to relevant officer", "Schedule site inspection"]

    if (text.toLowerCase().includes("water")) {
      return [...baseActions, "Check water supply infrastructure", "Coordinate with water department"]
    } else if (text.toLowerCase().includes("road")) {
      return [...baseActions, "Assess road condition", "Prepare repair estimate"]
    } else if (text.toLowerCase().includes("hospital")) {
      return [...baseActions, "Review medical facility standards", "Investigate staff conduct"]
    }

    return baseActions
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical":
        return "destructive"
      case "High":
        return "destructive"
      case "Medium":
        return "secondary"
      case "Low":
        return "outline"
      default:
        return "secondary"
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Positive":
        return "text-green-600"
      case "Neutral":
        return "text-blue-600"
      case "Negative":
        return "text-red-600"
      case "Urgent":
        return "text-orange-600"
      default:
        return "text-gray-600"
    }
  }

  const getSeverityColor = (score: number) => {
    if (score >= 80) return "text-red-600"
    if (score >= 60) return "text-orange-600"
    if (score >= 40) return "text-yellow-600"
    return "text-green-600"
  }

  const runAIAnalysis = async () => {
    setAnalyzing(true)
    setProgress(0)

    // Simulate AI processing stages
    const stages = [
      { name: "Text Preprocessing", duration: 500 },
      { name: "Sentiment Analysis", duration: 800 },
      { name: "Category Classification", duration: 1000 },
      { name: "Priority Assessment", duration: 700 },
      { name: "Department Routing", duration: 600 },
      { name: "Synopsis Generation", duration: 400 },
    ]

    let currentProgress = 0
    for (const stage of stages) {
      await new Promise((resolve) => setTimeout(resolve, stage.duration))
      currentProgress += 100 / stages.length
      setProgress(currentProgress)
    }

    // Generate mock AI analysis based on text content
    const mockAnalysis: AIAnalysisResult = {
      category: grievanceText.toLowerCase().includes("water")
        ? "Water Supply"
        : grievanceText.toLowerCase().includes("road")
          ? "Public Works"
          : grievanceText.toLowerCase().includes("hospital")
            ? "Healthcare"
            : grievanceText.toLowerCase().includes("school")
              ? "Education"
              : "General",

      priority:
        grievanceText.toLowerCase().includes("urgent") || grievanceText.toLowerCase().includes("emergency")
          ? "Critical"
          : grievanceText.toLowerCase().includes("severe") || grievanceText.toLowerCase().includes("serious")
            ? "High"
            : grievanceText.toLowerCase().includes("minor")
              ? "Low"
              : "Medium",

      sentiment: grievanceText.toLowerCase().includes("thank")
        ? "Positive"
        : grievanceText.toLowerCase().includes("urgent") || grievanceText.toLowerCase().includes("emergency")
          ? "Urgent"
          : grievanceText.toLowerCase().includes("disappointed") || grievanceText.toLowerCase().includes("frustrated")
            ? "Negative"
            : "Neutral",

      severityScore: (() => {
        let baseScore = 50
        if (grievanceText.toLowerCase().includes("urgent") || grievanceText.toLowerCase().includes("emergency")) {
          baseScore += 30
        } else if (grievanceText.toLowerCase().includes("severe") || grievanceText.toLowerCase().includes("serious")) {
          baseScore += 20
        }
        if (grievanceText.toLowerCase().includes("water") || grievanceText.toLowerCase().includes("health")) {
          baseScore += 10
        }
        return Math.min(baseScore, 100)
      })(),

      suggestedDepartment: grievanceText.toLowerCase().includes("water")
        ? "Water Resources Department"
        : grievanceText.toLowerCase().includes("road")
          ? "Public Works Department"
          : grievanceText.toLowerCase().includes("hospital")
            ? "Health Department"
            : grievanceText.toLowerCase().includes("school")
              ? "Education Department"
              : "General Administration",

      estimatedResolutionTime: grievanceText.toLowerCase().includes("urgent")
        ? "2-3 days"
        : grievanceText.toLowerCase().includes("severe")
          ? "5-7 days"
          : "7-10 days",

      keywords: extractKeywords(grievanceText),
      similarCases: Math.floor(Math.random() * 50) + 10,

      actionItems: generateActionItems(grievanceText),
      location: extractLocation(grievanceText),
      affectedPopulation:
        grievanceText.toLowerCase().includes("area") || grievanceText.toLowerCase().includes("locality")
          ? Math.floor(Math.random() * 500) + 50
          : undefined,
    }

    setAnalysis(mockAnalysis)
    setAnalyzing(false)

    if (onAnalysisComplete) {
      onAnalysisComplete(mockAnalysis)
    }
  }

  return (
    <div className="space-y-6">
      {/* AI Synopsis Trigger */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-primary" />
            <CardTitle>AI Synopsis Engine</CardTitle>
          </div>
          <CardDescription>Advanced AI-powered letter analysis and synopsis generation</CardDescription>
        </CardHeader>
        <CardContent>
          {!analyzing && !analysis && (
            <div className="text-center py-8">
              <Brain className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">Ready to analyze letter content using advanced AI algorithms</p>
              <Button onClick={runAIAnalysis} disabled={!grievanceText.trim()}>
                <Brain className="h-4 w-4 mr-2" />
                Start AI Synopsis
              </Button>
            </div>
          )}

          {analyzing && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-primary animate-pulse" />
                <span className="font-medium">AI Synopsis in Progress...</span>
              </div>
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground">Processing letter content with machine learning models</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Classification Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Classification Results</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="default" className="text-sm">
                    {analysis.category}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Priority Level</p>
                  <Badge variant={getPriorityColor(analysis.priority)} className="text-sm">
                    {analysis.priority}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Sentiment</p>
                  <span className={`text-sm font-medium ${getSentimentColor(analysis.sentiment)}`}>
                    {analysis.sentiment}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">Severity Score</p>
                  <span className={`text-sm font-bold ${getSeverityColor(analysis.severityScore)}`}>
                    {analysis.severityScore.toFixed(0)}/100
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Department Routing */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5" />
                <span>Smart Routing</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Suggested Department</p>
                  <p className="font-medium text-lg">{analysis.suggestedDepartment}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Based on content analysis and historical patterns
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Estimated Resolution Time</p>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">{analysis.estimatedResolutionTime}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">Based on similar cases and department workload</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Severity Assessment */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>Severity Assessment</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-muted-foreground">Severity Score</span>
                      <span className={`font-bold ${getSeverityColor(analysis.severityScore)}`}>
                        {analysis.severityScore.toFixed(0)}/100
                      </span>
                    </div>
                    <Progress value={analysis.severityScore} className="w-full" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Similar Cases Found</p>
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">{analysis.similarCases} cases</span>
                    </div>
                  </div>

                  {analysis.location && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Detected Location</p>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-green-600" />
                        <span className="font-medium">{analysis.location}</span>
                      </div>
                    </div>
                  )}

                  {analysis.affectedPopulation && (
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">Estimated Affected Population</p>
                      <span className="font-medium">{analysis.affectedPopulation} people</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommended Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analysis.actionItems.map((action, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{action}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Keywords and Insights */}
          <Card>
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Extracted Keywords</p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.keywords.map((keyword, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{analysis.similarCases}</p>
                    <p className="text-sm text-muted-foreground">Similar Cases</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-2xl font-bold ${getSeverityColor(analysis.severityScore)}`}>
                      {analysis.severityScore.toFixed(0)}
                    </p>
                    <p className="text-sm text-muted-foreground">Severity Score</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
