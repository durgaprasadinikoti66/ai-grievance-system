"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  User,
  Calendar,
  MessageSquare,
  Upload,
  Download,
  Filter,
  Search,
} from "lucide-react"

export default function DepartmentDashboard() {
  const [selectedGrievance, setSelectedGrievance] = useState<string | null>(null)
  const [statusUpdate, setStatusUpdate] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")

  // Mock department info - would come from auth context
  const departmentInfo = {
    name: "Public Works Department",
    officer: "Rajesh Kumar",
    designation: "Assistant Engineer",
    contact: "rajesh.kumar@gujarat.gov.in",
  }

  const stats = [
    { label: "Assigned to Me", value: "23", icon: User, color: "text-blue-600" },
    { label: "In Progress", value: "15", icon: Clock, color: "text-orange-600" },
    { label: "Resolved Today", value: "8", icon: CheckCircle, color: "text-green-600" },
    { label: "Overdue", value: "3", icon: AlertTriangle, color: "text-red-600" },
  ]

  const assignedGrievances = [
    {
      id: "GRV001234",
      subject: "Road repair needed on MG Road",
      category: "Public Works",
      priority: "High",
      status: "In Progress",
      submittedBy: "Amit Patel",
      submittedAt: "2024-01-15",
      assignedAt: "2024-01-16",
      dueDate: "2024-01-23",
      location: "MG Road, Sector 15",
      description: "Multiple potholes on MG Road near market area causing traffic issues and safety concerns.",
      aiAnalysis: {
        confidence: 0.94,
        riskScore: 75,
        estimatedCost: "₹2,50,000",
        affectedPopulation: 500,
      },
      updates: [
        { date: "2024-01-16", status: "Assigned", note: "Case assigned to PWD team", officer: "System" },
        {
          date: "2024-01-17",
          status: "Site Inspection",
          note: "Site inspection completed. Damage assessment in progress.",
          officer: "Rajesh Kumar",
        },
      ],
    },
    {
      id: "GRV001245",
      subject: "Drainage system blockage in residential area",
      category: "Public Works",
      priority: "Medium",
      status: "Pending Review",
      submittedBy: "Priya Shah",
      submittedAt: "2024-01-18",
      assignedAt: "2024-01-18",
      dueDate: "2024-01-25",
      location: "Residential Complex, Block B",
      description: "Drainage system blocked causing water logging during rains.",
      aiAnalysis: {
        confidence: 0.87,
        riskScore: 45,
        estimatedCost: "₹75,000",
        affectedPopulation: 150,
      },
      updates: [{ date: "2024-01-18", status: "Assigned", note: "Case assigned to PWD team", officer: "System" }],
    },
    {
      id: "GRV001256",
      subject: "Street light maintenance required",
      category: "Public Works",
      priority: "Low",
      status: "Resolved",
      submittedBy: "Kiran Joshi",
      submittedAt: "2024-01-10",
      assignedAt: "2024-01-11",
      dueDate: "2024-01-18",
      location: "Park Street, Near School",
      description: "Several street lights not working, creating safety issues at night.",
      aiAnalysis: {
        confidence: 0.91,
        riskScore: 30,
        estimatedCost: "₹15,000",
        affectedPopulation: 200,
      },
      updates: [
        { date: "2024-01-11", status: "Assigned", note: "Case assigned to PWD team", officer: "System" },
        {
          date: "2024-01-12",
          status: "In Progress",
          note: "Electrician team dispatched for inspection",
          officer: "Rajesh Kumar",
        },
        {
          date: "2024-01-15",
          status: "Resolved",
          note: "All street lights repaired and tested. Issue resolved.",
          officer: "Rajesh Kumar",
        },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "default"
      case "In Progress":
        return "secondary"
      case "Pending Review":
        return "outline"
      case "Overdue":
        return "destructive"
      default:
        return "outline"
    }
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

  const handleStatusUpdate = (grievanceId: string, newStatus: string, note: string) => {
    // Mock status update - would integrate with backend
    console.log(`Updating ${grievanceId} to ${newStatus}: ${note}`)
    setStatusUpdate("")
    setSelectedGrievance(null)
  }

  const filteredGrievances = assignedGrievances.filter((grievance) => {
    const matchesSearch =
      grievance.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      grievance.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || grievance.status.toLowerCase().replace(" ", "-") === filterStatus
    return matchesSearch && matchesFilter
  })

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Department Dashboard</h1>
            <div className="text-muted-foreground">
              <p>{departmentInfo.name}</p>
              <p>
                {departmentInfo.officer} - {departmentInfo.designation}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
            <Button variant="outline" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Bulk Update
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Grievances List */}
          <div className="lg:col-span-3">
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                  <div>
                    <CardTitle>Assigned Grievances</CardTitle>
                    <CardDescription>Cases assigned to your department</CardDescription>
                  </div>
                  <div className="flex space-x-2 mt-4 md:mt-0">
                    <div className="relative">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search grievances..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-8 w-full md:w-64"
                      />
                    </div>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-40">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="pending-review">Pending Review</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredGrievances.map((grievance) => (
                    <div key={grievance.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-sm text-muted-foreground">{grievance.id}</span>
                          <Badge variant={getPriorityColor(grievance.priority)}>{grievance.priority}</Badge>
                          <Badge variant={getStatusColor(grievance.status)}>{grievance.status}</Badge>
                        </div>
                        <div className="flex items-center space-x-2 mt-2 md:mt-0">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm text-muted-foreground">Due: {grievance.dueDate}</span>
                        </div>
                      </div>

                      <h4 className="font-medium mb-2">{grievance.subject}</h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{grievance.description}</p>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <span>Location: {grievance.location}</span>
                        <span>•</span>
                        <span>Submitted by: {grievance.submittedBy}</span>
                        <span>•</span>
                        <span>AI Confidence: {(grievance.aiAnalysis.confidence * 100).toFixed(0)}%</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <FileText className="h-4 w-4 mr-2" />
                                View Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                              <DialogHeader>
                                <DialogTitle>Grievance Details - {grievance.id}</DialogTitle>
                                <DialogDescription>Complete information and case history</DialogDescription>
                              </DialogHeader>

                              <Tabs defaultValue="details" className="w-full">
                                <TabsList className="grid w-full grid-cols-4">
                                  <TabsTrigger value="details">Details</TabsTrigger>
                                  <TabsTrigger value="analysis">AI Analysis</TabsTrigger>
                                  <TabsTrigger value="updates">Updates</TabsTrigger>
                                  <TabsTrigger value="actions">Actions</TabsTrigger>
                                </TabsList>

                                <TabsContent value="details" className="space-y-4">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                      <h4 className="font-medium mb-2">Basic Information</h4>
                                      <div className="space-y-2 text-sm">
                                        <p>
                                          <strong>ID:</strong> {grievance.id}
                                        </p>
                                        <p>
                                          <strong>Subject:</strong> {grievance.subject}
                                        </p>
                                        <p>
                                          <strong>Category:</strong> {grievance.category}
                                        </p>
                                        <p>
                                          <strong>Priority:</strong>{" "}
                                          <Badge variant={getPriorityColor(grievance.priority)}>
                                            {grievance.priority}
                                          </Badge>
                                        </p>
                                        <p>
                                          <strong>Status:</strong>{" "}
                                          <Badge variant={getStatusColor(grievance.status)}>{grievance.status}</Badge>
                                        </p>
                                      </div>
                                    </div>
                                    <div>
                                      <h4 className="font-medium mb-2">Timeline</h4>
                                      <div className="space-y-2 text-sm">
                                        <p>
                                          <strong>Submitted:</strong> {grievance.submittedAt}
                                        </p>
                                        <p>
                                          <strong>Assigned:</strong> {grievance.assignedAt}
                                        </p>
                                        <p>
                                          <strong>Due Date:</strong> {grievance.dueDate}
                                        </p>
                                        <p>
                                          <strong>Submitted by:</strong> {grievance.submittedBy}
                                        </p>
                                        <p>
                                          <strong>Location:</strong> {grievance.location}
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="font-medium mb-2">Description</h4>
                                    <p className="text-sm text-muted-foreground">{grievance.description}</p>
                                  </div>
                                </TabsContent>

                                <TabsContent value="analysis" className="space-y-4">
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Card>
                                      <CardHeader>
                                        <CardTitle className="text-lg">AI Assessment</CardTitle>
                                      </CardHeader>
                                      <CardContent className="space-y-3">
                                        <div className="flex justify-between">
                                          <span>Confidence Score:</span>
                                          <span className="font-bold text-green-600">
                                            {(grievance.aiAnalysis.confidence * 100).toFixed(1)}%
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>Risk Score:</span>
                                          <span className="font-bold text-orange-600">
                                            {grievance.aiAnalysis.riskScore}
                                          </span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>Estimated Cost:</span>
                                          <span className="font-bold">{grievance.aiAnalysis.estimatedCost}</span>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>Affected Population:</span>
                                          <span className="font-bold">
                                            {grievance.aiAnalysis.affectedPopulation} people
                                          </span>
                                        </div>
                                      </CardContent>
                                    </Card>
                                  </div>
                                </TabsContent>

                                <TabsContent value="updates" className="space-y-4">
                                  <div className="space-y-3">
                                    {grievance.updates.map((update, index) => (
                                      <div key={index} className="border-l-2 border-primary pl-4 pb-3">
                                        <div className="flex justify-between items-center mb-1">
                                          <Badge variant="outline">{update.status}</Badge>
                                          <span className="text-sm text-muted-foreground">{update.date}</span>
                                        </div>
                                        <p className="text-sm">{update.note}</p>
                                        <p className="text-xs text-muted-foreground">by {update.officer}</p>
                                      </div>
                                    ))}
                                  </div>
                                </TabsContent>

                                <TabsContent value="actions" className="space-y-4">
                                  <div className="space-y-4">
                                    <div>
                                      <label className="text-sm font-medium mb-2 block">Update Status</label>
                                      <Select>
                                        <SelectTrigger>
                                          <SelectValue placeholder="Select new status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="in-progress">In Progress</SelectItem>
                                          <SelectItem value="resolved">Resolved</SelectItem>
                                          <SelectItem value="requires-clarification">Requires Clarification</SelectItem>
                                          <SelectItem value="escalated">Escalated</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium mb-2 block">Add Note</label>
                                      <Textarea
                                        placeholder="Add status update note..."
                                        value={statusUpdate}
                                        onChange={(e) => setStatusUpdate(e.target.value)}
                                        rows={3}
                                      />
                                    </div>
                                    <Button className="w-full">Update Status</Button>
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </DialogContent>
                          </Dialog>

                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="outline" size="sm">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                Update Status
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Update Status - {grievance.id}</DialogTitle>
                                <DialogDescription>
                                  Update the status and add notes for this grievance
                                </DialogDescription>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div>
                                  <label className="text-sm font-medium mb-2 block">New Status</label>
                                  <Select>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="in-progress">In Progress</SelectItem>
                                      <SelectItem value="resolved">Resolved</SelectItem>
                                      <SelectItem value="requires-clarification">Requires Clarification</SelectItem>
                                      <SelectItem value="escalated">Escalated</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div>
                                  <label className="text-sm font-medium mb-2 block">Update Note</label>
                                  <Textarea
                                    placeholder="Describe the action taken or current status..."
                                    value={statusUpdate}
                                    onChange={(e) => setStatusUpdate(e.target.value)}
                                    rows={4}
                                  />
                                </div>
                                <Button
                                  className="w-full"
                                  onClick={() => handleStatusUpdate(grievance.id, "in-progress", statusUpdate)}
                                >
                                  Update Status
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>

                        <div className="text-sm text-muted-foreground">
                          Last updated: {grievance.updates[grievance.updates.length - 1]?.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <FileText className="h-4 w-4 mr-2" />
                  Generate Report
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Upload className="h-4 w-4 mr-2" />
                  Bulk Status Update
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule Inspection
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send Notification
                </Button>
              </CardContent>
            </Card>

            {/* Department Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>This month's statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Resolution Rate</span>
                    <span className="font-bold text-green-600">87%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Avg. Response Time</span>
                    <span className="font-bold">2.3 days</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Cases Resolved</span>
                    <span className="font-bold">156</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Citizen Satisfaction</span>
                    <span className="font-bold text-green-600">4.2/5</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <div>
                      <p className="font-medium">GRV001234</p>
                      <p className="text-muted-foreground">Due: Jan 23</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <div>
                      <p className="font-medium">GRV001245</p>
                      <p className="text-muted-foreground">Due: Jan 25</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-orange-600" />
                    <div>
                      <p className="font-medium">GRV001267</p>
                      <p className="text-muted-foreground">Due: Jan 28</p>
                    </div>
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
