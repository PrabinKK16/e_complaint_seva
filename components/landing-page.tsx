"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FileText, BarChart3, Shield, CheckCircle, Clock, Users } from "lucide-react"

export function LandingPage() {
  const [isLogin, setIsLogin] = useState(true)

  const services = [
    {
      icon: FileText,
      title: "Report Issues",
      description: "Submit complaints quickly and easily with our user-friendly form",
    },
    {
      icon: Clock,
      title: "Track Complaints",
      description: "Monitor the status of your complaints in real-time",
    },
    {
      icon: BarChart3,
      title: "Analytics for Admins",
      description: "Comprehensive dashboard with insights and complaint management",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">eComplaintSeva</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Digital complaint management system for efficient citizen services. Report, track, and resolve issues with
            transparency and speed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link href="/user">Submit Complaint</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/dashboard">Admin Dashboard</Link>
            </Button>
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-primary">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Auth Section */}
        <div className="max-w-md mx-auto">
          <Card className="shadow-lg">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className="flex bg-secondary rounded-lg p-1">
                  <Button
                    variant={isLogin ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setIsLogin(true)}
                    className={isLogin ? "bg-primary text-primary-foreground" : ""}
                  >
                    Login
                  </Button>
                  <Button
                    variant={!isLogin ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setIsLogin(false)}
                    className={!isLogin ? "bg-primary text-primary-foreground" : ""}
                  >
                    Sign Up
                  </Button>
                </div>
              </div>
              <CardTitle>{isLogin ? "Welcome Back" : "Create Account"}</CardTitle>
              <CardDescription>
                {isLogin
                  ? "Sign in to access your complaint dashboard"
                  : "Join eComplaintSeva to start submitting complaints"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter your full name" />
                </div>
              )}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="Enter your email" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="Enter your password" />
              </div>
              {!isLogin && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" placeholder="Confirm your password" />
                </div>
              )}
              <Button className="w-full bg-primary hover:bg-primary/90">
                {isLogin ? "Sign In" : "Create Account"}
              </Button>
              {isLogin && (
                <div className="text-center">
                  <Button variant="link" className="text-sm text-muted-foreground">
                    Forgot your password?
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-6 w-6 text-accent" />
              <span className="text-muted-foreground">Secure & Reliable</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Users className="h-6 w-6 text-accent" />
              <span className="text-muted-foreground">Multi-User Support</span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <Shield className="h-6 w-6 text-accent" />
              <span className="text-muted-foreground">Data Protection</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
