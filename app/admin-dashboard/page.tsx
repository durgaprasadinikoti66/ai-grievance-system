"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  FileText,
  Clock,
  CheckCircle,
  AlertTriangle,
  Search,
  Filter,
  Download,
  Bell,
  TrendingUp,
  Activity,
  Users,
  MapPin,
  Brain,
  Shield,
  Zap,
  Database,
  Server,
} from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    { label: "Total Grievances", value: "2,847", change: "+12%", icon: FileText, color: "text-blue-600" },
    { label: "Resolved Today", value: "156", change: "+8%", icon: CheckCircle, color: "text-green-600" },
    { label: "Pending Review", value: "423", change: "-5%", icon: Clock, color: "text-orange-600" },
    { label: "High Priority", value: "89", change: "+15%", icon: AlertTriangle, color: "text-red-600" },
  ]

  const systemHealth = [
    { name: "OCR Processing", status: "healthy", uptime: "99.8%", responseTime: "1.2s", icon: FileText },
    { name: "AI Analysis", status: "healthy", uptime: "99.5%", responseTime: "2.3s", icon: Brain },
    { name: "Database", status: "warning", uptime: "98.9%", responseTime: "0.8s", icon: Database },
    { name: "API Gateway", status: "healthy", uptime: "99.9%", responseTime: "0.3s", icon: Server },
  ]

  const realTimeData = {
    grievancesPerHour: [12, 15, 18, 22, 19, 25, 28, 31, 27, 24, 20, 18],
    resolutionRate: [85, 87, 89, 86, 88, 90, 87, 89, 91, 88, 90, 92],
    departmentWorkload: [
      { name: "Public Works", current: 45, capacity: 60, efficiency: 87 },
      { name: "Healthcare", current: 32, capacity: 40, efficiency: 86 },
      { name: "Education", current: 28, capacity: 35, efficiency: 83 },
      { name: "Revenue", current: 25, capacity: 30, efficiency: 80 },
    ],
  }

  const geographicData = [
    { district: "Ahmedabad", grievances: 456, resolved: 398, pending: 58 },
    { district: "Surat", grievances: 234, resolved: 201, pending: 33 },
    { district: "Vadodara", grievances: 189, resolved: 156, pending: 33 },
    { district: "Rajkot", grievances: 167, resolved: 134, pending: 33 },
  ]

  const recentGrievances = [
    {
      id: "GRV001234",
      subject: "Water supply issue in Sector 15",
      category: "Water Supply",
      priority: "High",
      status: "Under Review",
      department: "Public Works",
      submittedAt: "2 hours ago",
      aiScore: 0.92,
    },
    {
      id: "GRV001235",
      subject: "Road repair needed on MG Road",
      category: "Public Works",
      priority: "Medium",
      status: "Assigned",
      department: "PWD",
      submittedAt: "4 hours ago",
      aiScore: 0.87,
    },
    {
      id: "GRV001236",
      subject: "Hospital staff behavior complaint",
      category: "Healthcare",
      priority: "High",
      status: "In Progress",
      department: "Health",
      submittedAt: "6 hours ago",
      aiScore: 0.94,
    },
  ]

  const departmentPerformance = [
    { name: "Public Works", total: 456, resolved: 398, pending: 58, efficiency: 87 },
    { name: "Healthcare", total: 234, resolved: 201, pending: 33, efficiency: 86 },
    { name: "Education", total: 189, resolved: 156, pending: 33, efficiency: 83 },
    { name: "Revenue", total: 167, resolved: 134, pending: 33, efficiency: 80 },
  ]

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

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "default"
      case "In Progress":
        return "secondary"
      case "Under Review":
        return "outline"
      case "Assigned":
        return "secondary"
      default:
        return "outline"
    }
  }

  const getHealthColor = (status: string) => {
    switch (status) {
      case "healthy":
        return "text-green-600"
      case "warning":
        return "text-orange-600"
      case "error":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">CM Office Grievance Management System</p>
          </div>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Link href="/ai-analysis">
              <Button variant="outline" size="sm">
                <Brain className="h-4 w-4 mr-2" />
                AI Analysis
              </Button>
            </Link>
            <Link href="/document-processing">
              <Button variant="outline" size="sm">
                <FileText className="h-4 w-4 mr-2" />
                Document Center
              </Button>
            </Link>
            <Button variant="outline" size="sm">
              <Bell className="h-4 w-4 mr-2" />
              Notifications
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="monitoring">System Health</TabsTrigger>
            <TabsTrigger value="geographic">Geographic</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                      <span className={stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}>
                        {stat.change}
                      </span>{" "}
                      from last month
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Recent Grievances */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div>
                        <CardTitle>Recent Grievances</CardTitle>
                        <CardDescription>Latest submissions requiring attention</CardDescription>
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
                          <SelectTrigger className="w-32">
                            <Filter className="h-4 w-4 mr-2" />
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="in-progress">In Progress</SelectItem>
                            <SelectItem value="resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentGrievances.map((grievance) => (
                        <div key={grievance.id} className="border rounded-lg p-4 hover:bg-muted/50 transition-colors">
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="font-mono text-sm text-muted-foreground">{grievance.id}</span>
                              <Badge variant={getPriorityColor(grievance.priority)}>{grievance.priority}</Badge>
                              <Badge variant="outline">AI Score: {grievance.aiScore}</Badge>
                            </div>
                            <span className="text-sm text-muted-foreground mt-2 md:mt-0">{grievance.submittedAt}</span>
                          </div>
                          <h4 className="font-medium mb-2">{grievance.subject}</h4>
                          <div className="flex flex-wrap gap-2 text-sm">
                            <span className="text-muted-foreground">Category: {grievance.category}</span>
                            <span className="text-muted-foreground">•</span>
                            <span className="text-muted-foreground">Department: {grievance.department}</span>
                            <span className="text-muted-foreground">•</span>
                            <Badge variant={getStatusColor(grievance.status)}>{grievance.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Department Performance */}
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Department Performance</CardTitle>
                    <CardDescription>Resolution efficiency by department</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {departmentPerformance.map((dept) => (
                        <div key={dept.name} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-medium text-sm">{dept.name}</span>
                            <span className="text-sm text-muted-foreground">{dept.efficiency}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all duration-300"
                              style={{ width: `${dept.efficiency}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Resolved: {dept.resolved}</span>
                            <span>Pending: {dept.pending}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* AI Insights */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>AI Insights</CardTitle>
                    <CardDescription>System recommendations</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                        <p className="text-sm font-medium text-blue-900 dark:text-blue-100">High Priority Alert</p>
                        <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                          15 water supply complaints from same area detected
                        </p>
                      </div>
                      <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                        <p className="text-sm font-medium text-green-900 dark:text-green-100">Efficiency Improvement</p>
                        <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                          PWD response time improved by 23% this week
                        </p>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                        <p className="text-sm font-medium text-orange-900 dark:text-orange-100">Resource Allocation</p>
                        <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
                          Healthcare dept. may need additional staff
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Grievances Per Hour</span>
                  </CardTitle>
                  <CardDescription>Real-time submission trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Current Hour: 31 submissions</span>
                      <span className="text-green-600">↑ 12% from avg</span>
                    </div>
                    <div className="h-32 flex items-end space-x-1">
                      {realTimeData.grievancesPerHour.map((value, index) => (
                        <div
                          key={index}
                          className="flex-1 bg-primary/20 rounded-t"
                          style={{ height: `${(value / 35) * 100}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5" />
                    <span>Resolution Rate Trend</span>
                  </CardTitle>
                  <CardDescription>Monthly resolution efficiency</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Current Rate: 92%</span>
                      <span className="text-green-600">↑ 3% from last month</span>
                    </div>
                    <div className="h-32 flex items-end space-x-1">
                      {realTimeData.resolutionRate.map((value, index) => (
                        <div key={index} className="flex-1 bg-green-500/20 rounded-t" style={{ height: `${value}%` }} />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5" />
                  <span>Department Workload Analysis</span>
                </CardTitle>
                <CardDescription>Current capacity utilization across departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {realTimeData.departmentWorkload.map((dept) => (
                    <div key={dept.name} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{dept.name}</span>
                        <div className="flex items-center space-x-4 text-sm">
                          <span>Efficiency: {dept.efficiency}%</span>
                          <span className="text-muted-foreground">
                            {dept.current}/{dept.capacity}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Progress value={(dept.current / dept.capacity) * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Current Load: {dept.current} cases</span>
                          <span>Capacity: {dept.capacity} cases</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {systemHealth.map((system) => (
                <Card key={system.name}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{system.name}</CardTitle>
                    <system.icon className={`h-4 w-4 ${getHealthColor(system.status)}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Status:</span>
                        <Badge
                          variant={
                            system.status === "healthy"
                              ? "default"
                              : system.status === "warning"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {system.status}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Uptime:</span>
                        <span className="font-medium">{system.uptime}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Response:</span>
                        <span className="font-medium">{system.responseTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5" />
                    <span>System Performance</span>
                  </CardTitle>
                  <CardDescription>Real-time system metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>CPU Usage</span>
                        <span>67%</span>
                      </div>
                      <Progress value={67} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Memory Usage</span>
                        <span>45%</span>
                      </div>
                      <Progress value={45} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Storage Usage</span>
                        <span>23%</span>
                      </div>
                      <Progress value={23} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Network I/O</span>
                        <span>89%</span>
                      </div>
                      <Progress value={89} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Security Alerts</span>
                  </CardTitle>
                  <CardDescription>Recent security events</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 p-2 bg-green-50 dark:bg-green-950/20 rounded">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">System Backup Completed</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-blue-50 dark:bg-blue-950/20 rounded">
                      <Zap className="h-4 w-4 text-blue-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">SSL Certificate Renewed</p>
                        <p className="text-xs text-muted-foreground">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-orange-50 dark:bg-orange-950/20 rounded">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">High Login Attempts Detected</p>
                        <p className="text-xs text-muted-foreground">3 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="geographic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5" />
                  <span>Geographic Distribution</span>
                </CardTitle>
                <CardDescription>Grievances by district and region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {geographicData.map((district) => (
                    <div key={district.district} className="space-y-3 p-4 border rounded-lg">
                      <div className="flex justify-between items-center">
                        <h4 className="font-medium">{district.district}</h4>
                        <Badge variant="outline">{district.grievances} total</Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Resolution Rate:</span>
                          <span className="font-medium text-green-600">
                            {((district.resolved / district.grievances) * 100).toFixed(1)}%
                          </span>
                        </div>
                        <Progress value={(district.resolved / district.grievances) * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Resolved: {district.resolved}</span>
                          <span>Pending: {district.pending}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Category Distribution by Region</CardTitle>
                  <CardDescription>Most common grievance types per district</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Ahmedabad - Water Supply</span>
                        <span>34%</span>
                      </div>
                      <Progress value={34} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Surat - Public Works</span>
                        <span>28%</span>
                      </div>
                      <Progress value={28} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Vadodara - Healthcare</span>
                        <span>22%</span>
                      </div>
                      <Progress value={22} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Rajkot - Education</span>
                        <span>19%</span>
                      </div>
                      <Progress value={19} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Regional Performance Trends</CardTitle>
                  <CardDescription>Month-over-month improvement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {geographicData.map((district) => (
                      <div key={district.district} className="flex justify-between items-center">
                        <span className="text-sm font-medium">{district.district}</span>
                        <div className="flex items-center space-x-2">
                          <TrendingUp className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-green-600">+{Math.floor(Math.random() * 10) + 5}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
