"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { MapPin, Calendar, User, Phone, Building, Camera, Video, Mic, CheckCircle } from "lucide-react"

interface Complaint {
  id: string
  description: string
  location: string
  coordinates: string
  status: string
  date: string
  category: string
  priority: string
  hasPhoto: boolean
  hasVideo: boolean
  hasAudio: boolean
  isPublic: boolean
  citizenName: string
  citizenPhone: string
  assignedTo: string
}

interface ComplaintDetailProps {
  complaint: Complaint
  onStatusUpdate: (complaintId: string, newStatus: string) => void
}

export function ComplaintDetail({ complaint, onStatusUpdate }: ComplaintDetailProps) {
  const [newStatus, setNewStatus] = useState(complaint.status)
  const [updateNote, setUpdateNote] = useState("")
  const [showReviewDialog, setShowReviewDialog] = useState(false)
  const [allowReview, setAllowReview] = useState(true)

  const handleStatusUpdate = () => {
    if (newStatus === "completed") {
      setShowReviewDialog(true)
    } else {
      onStatusUpdate(complaint.id, newStatus)
      setUpdateNote("")
    }
  }

  const handleCompleteWithReview = () => {
    onStatusUpdate(complaint.id, "completed")
    setShowReviewDialog(false)
    setUpdateNote("")
    // Here you would typically send the review permission to the backend
    console.log(`Complaint ${complaint.id} completed. Allow citizen review: ${allowReview}`)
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

  return (
    <div className="space-y-6">
      {/* Complaint Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-xl">{complaint.id}</CardTitle>
              <p className="text-muted-foreground">{complaint.category}</p>
            </div>
            <div className="flex gap-2">
              <Badge className={getStatusColor(complaint.status)}>{complaint.status}</Badge>
              <Badge className={getPriorityColor(complaint.priority)}>{complaint.priority} priority</Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-medium mb-2">Description</h3>
            <p className="text-sm leading-relaxed bg-secondary/30 p-3 rounded-lg">{complaint.description}</p>
          </div>

          {/* Complaint Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>{complaint.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{new Date(complaint.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>{complaint.citizenName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span>{complaint.citizenPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4 text-muted-foreground" />
              <span>{complaint.assignedTo}</span>
            </div>
          </div>

          {/* Media Attachments */}
          <div>
            <h3 className="font-medium mb-2">Attachments</h3>
            <div className="flex gap-2">
              {complaint.hasPhoto && (
                <Button variant="outline" size="sm">
                  <Camera className="h-4 w-4 mr-1" />
                  View Photo
                </Button>
              )}
              {complaint.hasVideo && (
                <Button variant="outline" size="sm">
                  <Video className="h-4 w-4 mr-1" />
                  View Video
                </Button>
              )}
              {complaint.hasAudio && (
                <Button variant="outline" size="sm">
                  <Mic className="h-4 w-4 mr-1" />
                  Play Audio
                </Button>
              )}
              {!complaint.hasPhoto && !complaint.hasVideo && !complaint.hasAudio && (
                <p className="text-sm text-muted-foreground">No attachments</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Status Update */}
      <Card>
        <CardHeader>
          <CardTitle>Update Status</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Current Status</label>
              <Select value={newStatus} onValueChange={setNewStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Update Note (Optional)</label>
            <Textarea
              placeholder="Add a note about this status update..."
              value={updateNote}
              onChange={(e) => setUpdateNote(e.target.value)}
              className="min-h-[80px]"
            />
          </div>

          <Button onClick={handleStatusUpdate} disabled={newStatus === complaint.status} className="w-full md:w-auto">
            Update Status
          </Button>

          {/* Review Dialog */}
          <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Complete Complaint</DialogTitle>
                <DialogDescription>
                  You are marking this complaint as completed. Would you like to allow the citizen to review this
                  resolution?
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="allowReview"
                    checked={allowReview}
                    onChange={(e) => setAllowReview(e.target.checked)}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor="allowReview" className="text-sm">
                    Allow citizen to review and provide feedback on this resolution
                  </label>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowReviewDialog(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCompleteWithReview}>
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Complete Complaint
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  )
}
