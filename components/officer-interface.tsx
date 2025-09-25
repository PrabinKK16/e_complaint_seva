"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ComplaintDetail } from "@/components/complaint-detail"
import { NotificationBox } from "@/components/notification-box"
import { ArrowLeft, Bell, CheckCircle, Clock, AlertCircle } from "lucide-react"

// Mock complaint data
const mockComplaints = [
  {
    id: "ECM001",
    description:
      "Broken streetlight on Main Street causing safety issues during night hours. The light has been flickering for weeks and now completely stopped working.",
    location: "Main Street, Block A",
    coordinates: "28.6139, 77.2090",
    status: "pending",
    date: "2024-01-15",
    category: "Streetlights",
    priority: "high",
    hasPhoto: true,
    hasVideo: false,
    hasAudio: false,
    isPublic: true,
    citizenName: "Rajesh Kumar",
    citizenPhone: "+91-9876543210",
    assignedTo: "Electrical Department",
  },
  {
    id: "ECM002",
    description: "Garbage not collected for 3 days in residential area. Causing health hazards and bad smell.",
    location: "Green Park Colony",
    coordinates: "28.5355, 77.2090",
    status: "ongoing",
    date: "2024-01-14",
    category: "Sanitation",
    priority: "medium",
    hasPhoto: true,
    hasVideo: true,
    hasAudio: false,
    isPublic: false,
    citizenName: "Anonymous",
    citizenPhone: "Hidden",
    assignedTo: "Sanitation Department",
  },
]

export function OfficerInterface() {
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null)
  const [complaints, setComplaints] = useState(mockComplaints)

  const selectedComplaintData = complaints.find((c) => c.id === selectedComplaint)

  const updateComplaintStatus = (complaintId: string, newStatus: string) => {
    setComplaints((prev) =>
      prev.map((complaint) => (complaint.id === complaintId ? { ...complaint, status: newStatus } : complaint)),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "ongoing":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20"
      case "completed":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      case "low":
        return "bg-green-500/10 text-green-500 border-green-500/20"
      default:
        return "bg-gray-500/10 text-gray-500 border-gray-500/20"
    }
  }

  if (selectedComplaintData) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button variant="outline" onClick={() => setSelectedComplaint(null)} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Complaints
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ComplaintDetail complaint={selectedComplaintData} onStatusUpdate={updateComplaintStatus} />
          </div>
          <div>
            <NotificationBox complaintId={selectedComplaintData.id} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-primary">Officer Dashboard</h1>
          <p className="text-muted-foreground">Manage assigned complaints and update status</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-orange-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-500/10 rounded-lg">
                <AlertCircle className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-orange-500">
                  {complaints.filter((c) => c.status === "pending").length}
                </p>
                <p className="text-xs text-muted-foreground">Pending Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Clock className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-blue-500">
                  {complaints.filter((c) => c.status === "ongoing").length}
                </p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">
                  {complaints.filter((c) => c.status === "completed").length}
                </p>
                <p className="text-xs text-muted-foreground">Completed Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assigned Complaints */}
      <Card>
        <CardHeader>
          <CardTitle>Assigned Complaints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {complaints.map((complaint) => (
              <Card
                key={complaint.id}
                className="border-primary/10 hover:border-primary/30 transition-colors cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono text-sm font-medium text-primary">{complaint.id}</span>
                            <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                            <Badge className={getPriorityColor(complaint.priority)}>
                              {complaint.priority} priority
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{complaint.category}</p>
                        </div>
                      </div>

                      <p className="text-sm leading-relaxed line-clamp-2">{complaint.description}</p>

                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-muted-foreground">
                        <span>📍 {complaint.location}</span>
                        <span>📅 {new Date(complaint.date).toLocaleDateString()}</span>
                        <span>👤 {complaint.citizenName}</span>
                        <span>🏢 {complaint.assignedTo}</span>
                      </div>
                    </div>

                    <div className="flex md:flex-col gap-2">
                      <Button
                        size="sm"
                        onClick={() => setSelectedComplaint(complaint.id)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {complaints.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <p>No complaints assigned to you at the moment.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
