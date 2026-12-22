"use client"

import { Link } from "react-router-dom"
import { Mail } from "lucide-react"
import { DashboardCard } from "../components/DashboardCard"

export const ForgotPasswordPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-[#060d27] via-[#0f1e46] to-[#132553] p-6">
      <DashboardCard className="relative w-full max-w-lg border border-border/40 bg-card/85 backdrop-blur supports-backdrop-filter:bg-card/70">
        <h1 className="text-2xl font-semibold text-center text-foreground">Forgot password</h1>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Self-service password reset is not currently available. Please contact your hospital administrator for help
          resetting your password.
        </p>

        <div className="mt-8 space-y-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Mail className="h-6 w-6" />
          </div>
          <Link to="/login" className="inline-flex items-center justify-center text-sm font-semibold text-primary hover:underline">
            Back to sign in
          </Link>
        </div>
      </DashboardCard>
    </div>
  )
}

export default ForgotPasswordPage
