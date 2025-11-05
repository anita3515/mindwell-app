import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, role, loading } = useAuth()
  if (loading) return <div className="p-6 text-white">Loading...</div>
  if (!user) return <Navigate to="/login" replace />

  if (requiredRole && role !== requiredRole) {
    // If this route needs Admin but user isn't one, send to user dashboard
    return <Navigate to="/dashboard" replace />
  }
  return children
}
