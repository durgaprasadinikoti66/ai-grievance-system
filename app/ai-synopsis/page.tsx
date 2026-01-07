"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select"
import { ArrowLeft, Search, Filter, TrendingUp, AlertTriangle } from "lucide-react"
import Link from "next/link"
import AIAnalysisEngine from "@/components/ai-analysis-engine"
import SynopsisGenerator from "@/components/synopsis-generator"

export default function AIAnalysisPage() {
  const [testText, setTestText] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [showSynopsis, setShowSynopsis] = useState(false)
  const [activeTab, setActiveTab] = useState("analysis") // "analysis" or "synopsis"

  const sampleTexts = [
    {
      title: "Water Supply Issue",
      text: "Dear Sir/Madam, I am writing to bring to your attention the severe water shortage issue in our locality. The water supply has been irregular for the past two weeks in Sector 15, Block A, causing significant inconvenience to approximately 50 households. I request immediate action to resolve this urgent matter.",
    },
    {
      title: "Road Repair Request",
      text: "We hereby request urgent repair of the damaged road section on MG Road near the market area. The multiple potholes have made commuting difficult and dangerous for residents. This is a high priority safety concern affecting daily transportation.",
    },
    {
      title: "Hospital Complaint",
      text: "I want to file a complaint about the poor behavior of hospital staff at the government hospital. The nurses were rude and unprofessional during my visit yesterday. This kind of treatment is unacceptable in a healthcare facility.",
    },
  ]

  const recentAnalyses = [
    {
      id: "AI001",
      grievanceId: "GRV001234",
      category: "Water Supply",
      priority: "High",
      severityScore: 85,
      sentiment: "Urgent",
      department: "Water Resources",
      analyzedAt: "2 hours ago",
    },
    {
      id: "AI002",
      grievanceId: "GRV001235",
      category: "Public Works",
      priority: "Medium",
      severityScore: 55,
      sentiment: "Neutral",
      department: "PWD",
      analyzedAt: "4 hours ago",
    },
    {
      id: "AI003",
      grievanceId: "GRV001236",
      category: "Healthcare",
      priority: "High",
      severityScore: 75,
      sentiment: "Negative",
      department: "Health",
      analyzedAt: "6 hours ago",
    },
  ]

  const loadSampleText = (text: string) => {
    setTestText(text)
    setShowSynopsis(true)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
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

  const getSeverityColor = (score: number) => {
    if (score >= 80) return "text-red-600"
    if (score >= 60) return "text-orange-600"
    if (score >= 40) return "text-yellow-600"
    return "text-green-600"
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Link href="/admin-dashboard" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground">AI Analysis Center</h1>
            <p className="text-muted-foreground">
              Advanced grievance analysis, classification, and synopsis generation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* AI Analysis Engine */}
          <div className="lg:col-span-2 space-y-6">
            {/* Test Input */}
            <Card>
              <CardHeader>
                <CardTitle>Test AI Analysis & Synopsis Generation</CardTitle>
                <CardDescription>Enter grievance text to test both AI analysis and synopsis generation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Sample Texts</label>
                  <div className="flex flex-wrap gap-2">
                    {sampleTexts.map((sample, index) => (
                      <Button key={index} variant="outline" size="sm" onClick={() => loadSampleText(sample.text)}>
                        {sample.title}
                      </Button>
                    ))}
                  </div>
                </div>

                <Textarea
                  placeholder="Enter grievance text for AI analysis and synopsis generation..."
                  value={testText}
                  onChange={(e) => setTestText(e.target.value)}
                  rows={6}
                  className="font-mono text-sm"
                />

                {testText.trim() && (
                  <div className="flex space-x-2 border-b">
                    <Button
                      variant={activeTab === "analysis" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab("analysis")}
                    >
                      AI Analysis
                    </Button>
                    <Button
                      variant={activeTab === "synopsis" ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab("synopsis")}
                    >
                      Synopsis Generation
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {testText.trim() && activeTab === "analysis" && <AIAnalysisEngine grievanceText={testText} />}

            {testText.trim() && activeTab === "synopsis" && (
              <SynopsisGenerator
                letterContent={testText}
                onSynopsisGenerated={(synopsis) => {
                  console.log("[v0] Synopsis generated in AI Analysis page:", synopsis)
                }}
              />
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Recent Analyses */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Recent Analyses</CardTitle>
                    <CardDescription>Latest AI processing results</CardDescription>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-24">
                      <Filter className="h-4 w-4" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All</SelectItem>
                      <SelectItem value="water">Water</SelectItem>
                      <SelectItem value="roads">Roads</SelectItem>
                      <SelectItem value="health">Health</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAnalyses.map((analysis) => (
                    <div key={analysis.id} className="border rounded-lg p-3 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-xs text-muted-foreground">{analysis.id}</span>
                        <Badge variant={getPriorityColor(analysis.priority)}>{analysis.priority}</Badge>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Category:</span>
                          <span className="font-medium">{analysis.category}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Severity Score:</span>
                          <span className={`font-medium ${getSeverityColor(analysis.severityScore)}`}>
                            {analysis.severityScore}/100
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Department:</span>
                          <span className="font-medium">{analysis.department}</span>
                        </div>
                      </div>

                      <p className="text-xs text-muted-foreground mt-2">{analysis.analyzedAt}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>AI Performance</span>
                </CardTitle>
                <CardDescription>System accuracy and metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Classification Accuracy</span>
                    <span className="font-bold text-green-600">94.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Synopsis Quality Score</span>
                    <span className="font-bold text-blue-600">91.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Processing Speed</span>
                    <span className="font-bold">2.3s avg</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Analyses Today</span>
                    <span className="font-bold">1,247</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* System Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-orange-600" />
                  <span>System Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <p className="text-sm font-medium text-red-900 dark:text-red-100">High Risk Pattern Detected</p>
                    <p className="text-xs text-red-700 dark:text-red-300 mt-1">
                      Multiple water supply complaints from same area
                    </p>
                  </div>
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <p className="text-sm font-medium text-orange-900 dark:text-orange-100">Model Confidence Drop</p>
                    <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
                      Healthcare category showing lower accuracy
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Processing Milestone</p>
                    <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                      10,000 grievances analyzed this month
                    </p>
                  </div>
                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="text-sm font-medium text-green-900 dark:text-green-100">Synopsis Feature Active</p>
                    <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                      AI synopsis generation now available for all grievances
                    </p>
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
