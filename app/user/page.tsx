import { ComplaintForm } from "@/components/complaint-form"

export default function UserPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">Submit Complaint</h1>
            <p className="text-muted-foreground">Register your complaint with ease</p>
          </div>
          <ComplaintForm />
        </div>
      </div>
    </div>
  )
}
