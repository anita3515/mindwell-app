// src/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth, db } from './firebase'
import { doc, getDoc } from 'firebase/firestore'

const AuthCtx = createContext(null)
export function useAuth() { return useContext(AuthCtx) }

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)    // Firebase user object
  const [role, setRole] = useState('User')  // 'User' | 'Admin'
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setLoading(true)
      try {
        if (!u) {
          setUser(null)
          setRole('User')
          return
        }
        setUser(u)
        // Try to read users/{uid} for role & name
        try {
          const snap = await getDoc(doc(db, 'users', u.uid))
          if (snap.exists()) {
            const data = snap.data() || {}
            setRole(data.role || 'User')
          } else {
            setRole('User') // no doc yet; safe default
          }
        } catch (e) {
          // Permission error? Default to 'User' so UI still works.
          console.warn('User doc read failed:', e?.message)
          setRole('User')
        }
      } finally {
        setLoading(false)
      }
    })
    return () => unsub()
  }, [])

  const value = { user, role, loading, signOut: () => signOut(auth) }
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>
}
