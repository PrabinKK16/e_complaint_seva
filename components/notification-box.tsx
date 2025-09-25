"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, Clock, AlertTriangle } from "lucide-react"

interface NotificationBoxProps {
  complaintId: string
}

// Mock notification data
const mockNotifications = [
  {
    id: 1,
    type: "info",
    message: "Complaint assigned to Electrical Department",
    timestamp: "2024-01-15 09:30 AM",
    sent: true,
  },
  {
    id: 2,
    type: "success",
    message: "Engineer dispatched to location",
    timestamp: "2024-01-15 11:45 AM",
    sent: true,
  },
  {
    id: 3,
    type: "warning",
    message: "Awaiting parts delivery - Expected delay of 2 days",
    timestamp: "2024-01-15 02:15 PM",
    sent: false,
  },
]

export function NotificationBox({ complaintId }: NotificationBoxProps) {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />
      case "info":
        return <Clock className="h-4 w-4 text-blue-500" />
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "success":
        return "border-green-500/20 bg-green-500/5"
      case "warning":
        return "border-yellow-500/20 bg-yellow-500/5"
      case "info":
        return "border-blue-500/20 bg-blue-500/5"
      default:
        return "border-muted"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Citizen Updates
        </CardTitle>
        <p className="text-sm text-muted-foreground">Messages sent to the citizen for complaint {complaintId}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {mockNotifications.map((notification) => (
            <div key={notification.id} className={`p-3 rounded-lg border ${getNotificationColor(notification.type)}`}>
              <div className="flex items-start gap-3">
                {getNotificationIcon(notification.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-relaxed">{notification.message}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                    <Badge variant={notification.sent ? "default" : "outline"} className="text-xs">
                      {notification.sent ? "Sent" : "Pending"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 p-3 bg-secondary/30 rounded-lg">
          <p className="text-xs text-muted-foreground">
            All updates are automatically sent to the citizen via SMS and email when the complaint status changes.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
