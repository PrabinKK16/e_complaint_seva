"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar, Eye, Camera, Video, Mic } from "lucide-react"

// Mock complaint data
const mockComplaints = [
  {
    id: "ECM001",
    description: "Broken streetlight on Main Street causing safety issues during night hours",
    location: "Main Street, Block A",
    status: "pending",
    date: "2024-01-15",
    category: "Streetlights",
    hasPhoto: true,
    hasVideo: false,
    hasAudio: false,
    isPublic: true,
  },
  {
    id: "ECM002",
    description: "Garbage not collected for 3 days in residential area",
    location: "Green Park Colony",
    status: "ongoing",
    date: "2024-01-14",
    category: "Sanitation",
    hasPhoto: true,
    hasVideo: true,
    hasAudio: false,
    isPublic: false,
  },
  {
    id: "ECM003",
    description: "Pothole on highway causing vehicle damage",
    location: "Highway 101, KM 45",
    status: "completed",
    date: "2024-01-13",
    category: "Roads",
    hasPhoto: true,
    hasVideo: false,
    hasAudio: true,
    isPublic: true,
  },
  {
    id: "ECM004",
    description: "Water supply disruption in apartment complex",
    location: "Sunrise Apartments",
    status: "pending",
    date: "2024-01-12",
    category: "Water",
    hasPhoto: false,
    hasVideo: false,
    hasAudio: true,
    isPublic: true,
  },
]

interface ComplaintListProps {
  searchTerm: string
  statusFilter: string
  sortBy: string
}

export function ComplaintList({ searchTerm, statusFilter, sortBy }: ComplaintListProps) {
  const [selectedComplaint, setSelectedComplaint] = useState<string | null>(null)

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

  const filteredComplaints = mockComplaints
    .filter((complaint) => {
      const matchesSearch =
        complaint.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.id.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || complaint.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.date).getTime() - new Date(a.date).getTime()
        case "status":
          return a.status.localeCompare(b.status)
        case "location":
          return a.location.localeCompare(b.location)
        default:
          return 0
      }
    })

  return (
    <div className="space-y-4">
      {filteredComplaints.map((complaint) => (
        <Card key={complaint.id} className="border-primary/10 hover:border-primary/30 transition-colors">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-medium text-primary">{complaint.id}</span>
                      <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
                      {!complaint.isPublic && (
                        <Badge variant="outline" className="text-xs">
                          Private
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{complaint.category}</p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed">{complaint.description}</p>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {complaint.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(complaint.date).toLocaleDateString()}
                  </div>
                </div>

                {/* Media indicators */}
                <div className="flex items-center gap-2">
                  {complaint.hasPhoto && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                      <Camera className="h-3 w-3" />
                      Photo
                    </div>
                  )}
                  {complaint.hasVideo && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                      <Video className="h-3 w-3" />
                      Video
                    </div>
                  )}
                  {complaint.hasAudio && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground bg-secondary/50 px-2 py-1 rounded">
                      <Mic className="h-3 w-3" />
                      Audio
                    </div>
                  )}
                </div>
              </div>

              <div className="flex md:flex-col gap-2">
                <Button size="sm" variant="outline" onClick={() => setSelectedComplaint(complaint.id)}>
                  <Eye className="h-4 w-4 mr-1" />
                  View Details
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {filteredComplaints.length === 0 && (
        <div className="text-center py-8 text-muted-foreground">
          <p>No complaints found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
