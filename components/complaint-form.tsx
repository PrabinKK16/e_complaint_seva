"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Camera, Video, Mic, MapPin, Navigation, CheckCircle } from "lucide-react"

export function ComplaintForm() {
  const [description, setDescription] = useState("")
  const [isPublic, setIsPublic] = useState(true)
  const [location, setLocation] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [complaintId, setComplaintId] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Generate mock complaint ID
    const id = "ECM" + Math.random().toString(36).substr(2, 9).toUpperCase()
    setComplaintId(id)
    setIsSubmitted(true)
  }

  const handleLocationDetect = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude.toFixed(6)}, ${position.coords.longitude.toFixed(6)}`)
        },
        () => {
          setLocation("Location access denied")
        },
      )
    }
  }

  if (isSubmitted) {
    return (
      <Card className="border-primary/20">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <CheckCircle className="h-16 w-16 text-primary mx-auto" />
            <h2 className="text-2xl font-bold text-primary">Complaint Registered Successfully!</h2>
            <div className="bg-secondary/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Your Complaint ID</p>
              <p className="text-xl font-mono font-bold text-primary">{complaintId}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              You will receive updates on your complaint status via SMS/Email
            </p>
            <Button
              onClick={() => {
                setIsSubmitted(false)
                setDescription("")
                setLocation("")
                setComplaintId("")
              }}
              className="w-full"
            >
              Register Another Complaint
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="text-xl text-center">Register New Complaint</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Describe your complaint</Label>
            <Textarea
              id="description"
              placeholder="Please provide detailed information about your complaint..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[120px] resize-none"
              required
            />
          </div>

          {/* Media Upload Options */}
          <div className="space-y-3">
            <Label>Attach Evidence </Label>
            <div className="grid grid-cols-3 gap-3">
              <Button type="button" variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Camera className="h-6 w-6" />
                <span className="text-xs">Photo</span>
              </Button>
              <Button type="button" variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Video className="h-6 w-6" />
                <span className="text-xs">Video</span>
              </Button>
              <Button type="button" variant="outline" className="h-20 flex-col gap-2 bg-transparent">
                <Mic className="h-6 w-6" />
                <span className="text-xs">Voice</span>
              </Button>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-3">
            <Label>Location</Label>
            <div className="space-y-2">
              <Button type="button" onClick={handleLocationDetect} className="w-full bg-primary hover:bg-primary/90">
                <Navigation className="h-4 w-4 mr-2" />
                Detect Current Location
              </Button>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Textarea
                  placeholder="Or enter location manually..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-10 min-h-[60px] resize-none"
                />
              </div>
            </div>
          </div>

          {/* Privacy Toggle */}
          <div className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
            <div className="space-y-1">
              <Label htmlFor="privacy">Complaint Visibility</Label>
              <p className="text-xs text-muted-foreground">
                {isPublic ? "Public - Your details will be visible" : "Private - Your details will be hidden"}
              </p>
            </div>
            <Switch id="privacy" checked={isPublic} onCheckedChange={setIsPublic} />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full h-12 text-lg bg-accent hover:bg-accent/90 text-accent-foreground"
            disabled={!description.trim()}
          >
            Register Complaint
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
