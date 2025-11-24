// src/Dashboard.jsx
import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate, NavLink, Link } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth, db } from './firebase.js'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { useAuth } from './AuthContext.jsx'
import { getStatusForEmotion } from './moodRules.js'

// helper to get first name
function useFirstName(user) {
  return useMemo(() => {
    if (user?.displayName) return user.displayName.split(' ')[0]
    if (user?.email) return user.email.split('@')[0]
    return 'Jane'
  }, [user])
}

// severity order for tie-breaking: Manic > Depressed > Burnt Out > Stressed > Stable
const SEVERITY_ORDER = ['Stable', 'Stressed', 'Burnt Out', 'Depressed', 'Manic']
const SEVERITY_RANK = SEVERITY_ORDER.reduce((acc, status, index) => {
  acc[status] = index
  return acc
}, {})

export default function Dashboard() {
  const { user, role, loading } = useAuth()
  const nav = useNavigate()

  // if admin logs in here, push them away
  useEffect(() => {
    if (!loading && role === 'Admin') nav('/admin', { replace: true })
  }, [role, loading, nav])

  const firstName = useFirstName(user)

  // === Questionnaire state (three numbered rows) ===
  const q1Options = ['Focused', 'Anxious', 'Overwhelmed', 'Withdrawn', 'Impulsive']
  const q2Options = ['Calm', 'Preoccupied', 'Low energy', 'Hopeless', 'Racing thoughts']
  const q3Options = [
    'Emotionally balanced',
    'Mentally fatigued',
    'Difficulty concentrating',
    'Disengaged',
    'Overly energetic',
  ]

  const [q1, setQ1] = useState('Focused')
  const [q2, setQ2] = useState('Low energy')
  const [q3, setQ3] = useState('Mentally fatigued')

  const [note, setNote] = useState('')
  const [lastEntry, setLastEntry] = useState(null)
  const [resourceStatus, setResourceStatus] = useState(null)

  // Compute final mentalStatus from 3 emotions
  function computeMentalStatusFromSelections(e1, e2, e3) {
    const s1 = getStatusForEmotion(e1)
    const s2 = getStatusForEmotion(e2)
    const s3 = getStatusForEmotion(e3)

    const counts = {}
    ;[s1, s2, s3].forEach((s) => {
      if (!s) return
      counts[s] = (counts[s] || 0) + 1
    })

    let best = null
    let bestCount = -1

    Object.keys(counts).forEach((status) => {
      const count = counts[status]
      if (best === null) {
        best = status
        bestCount = count
        return
      }

      // If higher count, replace
      if (count > bestCount) {
        best = status
        bestCount = count
        return
      }

      // If tie → choose more severe (higher SEVERITY_RANK)
      if (count === bestCount) {
        const currentRank = SEVERITY_RANK[status] ?? 0
        const bestRank = SEVERITY_RANK[best] ?? 0
        if (currentRank > bestRank) {
          best = status
          bestCount = count
        }
      }
    })

    // Safety fallback
    return best || 'Stable'
  }

  async function handleLogMood() {
    if (!user) return

    const mentalStatus = computeMentalStatusFromSelections(q1, q2, q3)
    const when = new Date().toLocaleString()

    // show immediately in UI
    setLastEntry({ status: mentalStatus, when })
    setResourceStatus(mentalStatus)
    setNote('')

    // save to Firestore with the new structure
    try {
      const ref = collection(db, 'users', user.uid, 'moods')
      await addDoc(ref, {
        type: 'questionnaire',
        emotionsSelected: {
          q1,
          q2,
          q3,
        },
        mentalStatus, // main mental status field
        mood: mentalStatus, // compatibility field for any older code
        note: note || '',
        createdAt: serverTimestamp(),
        createdAtLocal: new Date().toISOString(), // helpful fallback for reports
      })
    } catch (err) {
      console.error('Failed to save mood:', err)
    }
  }

  async function handleLogout() {
    try {
      await signOut(auth)
      nav('/login', { replace: true })
    } catch (e) {
      console.error('Logout error:', e)
    }
  }

  if (loading) {
    return <div className="p-6 text-white">Loading...</div>
  }

  // nav styling (same as reports/resources)
  const navBase = 'text-sm font-medium leading-normal transition-opacity'
  const navInactive = 'text-text-light dark:text-text-dark opacity-70 hover:opacity-100'
  const navActive = 'text-primary dark:text-white hover:opacity-80'
  const navClass = ({ isActive }) => `${navBase} ${isActive ? navActive : navInactive}`

  // chip styles for questionnaire
  const chipBase =
    'flex cursor-pointer h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-4 text-sm font-medium leading-normal transition-colors'
  const chipActive = 'bg-primary text-white border border-primary/20 dark:border-primary/50 hover:opacity-90'
  const chipInactive = 'bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20'

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        {/* TOP BAR */}
        <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-gray-300/50 dark:border-white/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* left: brand */}
              <div className="flex items-center gap-4 text-primary dark:text-white">
                <div className="text-2xl">
                  <span className="material-symbols-outlined">self_improvement</span>
                </div>
                <h2 className="text-primary dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">
                  MindWell
                </h2>
              </div>

              {/* middle nav */}
              <nav className="hidden md:flex items-center gap-9">
                <NavLink to="/dashboard" className={navClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/reports" className={navClass}>
                  Reports
                </NavLink>
                <NavLink to="/resources" className={navClass}>
                  Resources
                </NavLink>
              </nav>

              {/* right: logout + avatar */}
              <div className="flex items-center justify-end gap-4">
                <button
                  onClick={handleLogout}
                  className="hidden md:inline-flex items-center justify-center rounded-lg h-9 px-3 bg-primary text-white text-sm font-medium hover:opacity-90"
                >
                  Logout
                </button>
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHxXEInK5-ujeZgwDRlHS-ree9WQOiUenJLsZNYmiueMvHctoe3W5kafq6Mz9ksoQSGkHWUcgy6K-Rg5FKiT6A4_j-tuJwGd3pCh8DCoK7ClYgxm5OWOTTvZPIzeVD6TzJmrvKVfgPfp8NfNrwef5e8tIffycUuFMQQV6OQIcmgE1rJuA4pr5ZQKM38tKDn5PCiNE2zMhAAs-n0qkfCtpEcbsw9z5ZsRWBmnd6PmG1HxMhVQ2GIWjhwzx7fL9_ePbCVBjsqzb0zsEo")',
                  }}
                />
              </div>
            </div>
          </div>
        </header>

        {/* MAIN */}
        <main className="layout-container flex h-full grow flex-col">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="layout-content-container flex flex-col w-full gap-8">
              {/* greeting */}
              <div className="flex flex-wrap justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <p className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
                    Hello, {firstName}!
                  </p>
                  <p className="text-text-muted-light dark:text-text-muted-dark text-lg font-normal leading-normal">
                    How are you feeling today?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* LEFT: questionnaire form */}
                <div className="lg:col-span-2 flex flex-col gap-8">
                  <div className="bg-card-light dark:bg-card-dark p-6 md:p-8 rounded-xl shadow-sm border border-black/5 dark:border-white/5">
                    <h2 className="text-text-light dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em] mb-6">
                      From below select what suits you more
                    </h2>

                    <div className="flex flex-col gap-6">
                      {/* Q1 */}
                      <div className="flex items-center gap-4">
                        <span className="text-text-muted-light dark:text-text-muted-dark font-medium">1.</span>
                        <div className="flex gap-2.5 flex-wrap">
                          {q1Options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setQ1(opt)}
                              className={`${chipBase} ${q1 === opt ? chipActive : chipInactive}`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Q2 */}
                      <div className="flex items-center gap-4">
                        <span className="text-text-muted-light dark:text-text-muted-dark font-medium">2.</span>
                        <div className="flex gap-2.5 flex-wrap">
                          {q2Options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setQ2(opt)}
                              className={`${chipBase} ${q2 === opt ? chipActive : chipInactive}`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Q3 */}
                      <div className="flex items-center gap-4">
                        <span className="text-text-muted-light dark:text-text-muted-dark font-medium">3.</span>
                        <div className="flex gap-2.5 flex-wrap">
                          {q3Options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setQ3(opt)}
                              className={`${chipBase} ${q3 === opt ? chipActive : chipInactive}`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* note */}
                    <div className="mt-6">
                      <label
                        htmlFor="mood-notes"
                        className="block text-sm font-medium text-text-muted-light dark:text-text-muted-dark mb-2"
                      >
                        Add a note (optional)
                      </label>
                      <textarea
                        id="mood-notes"
                        rows={4}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="What's on your mind? Describe what's influencing your mood..."
                        className="block w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-white/5 shadow-sm focus:border-primary focus:ring-primary dark:text-text-dark sm:text-sm"
                      />
                    </div>

                    {/* button */}
                    <div className="flex pt-6 justify-start">
                      <button
                        onClick={handleLogMood}
                        className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                      >
                        <span className="truncate">Log Mood</span>
                      </button>
                    </div>

                    {/* after log, show CTA to resources */}
                    {resourceStatus && (
                      <div className="mt-6 rounded-lg bg-primary/10 dark:bg-primary/20 p-4 flex items-center justify-between gap-3">
                        <p className="text-sm text-text-light dark:text-white">
                          Your current mental status is <strong>{resourceStatus}</strong>. See resources for this?
                        </p>
                        <Link
                          to={`/resources?status=${encodeURIComponent(resourceStatus)}`}
                          className="rounded-md bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90"
                        >
                          View
                        </Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* RIGHT */}
                <div className="lg:col-span-1 flex flex-col gap-8">
                  <div className="bg-card-accent-light dark:bg-card-accent-dark p-6 rounded-xl shadow-sm border border-black/5 dark:border-white/5 flex flex-col items-center text-center">
                    <div className="bg-primary/10 dark:bg-primary/20 text-primary dark:text-card-accent-light rounded-full p-3 mb-4">
                      <span className="material-symbols-outlined text-3xl">bar_chart</span>
                    </div>
                    <h3 className="text-lg font-bold text-text-light dark:text-white mb-2">Track Your Progress</h3>
                    <p className="text-text-muted-light dark:text-text-muted-dark text-sm mb-4">
                      See your mood trends and gain insights from your check-ins.
                    </p>
                    <Link
                      to="/reports"
                      className="w-full flex items-center justify-center rounded-lg h-11 px-5 bg-primary text-white text-base font-bold leading-normal hover:opacity-90 transition-opacity"
                    >
                      View My Reports
                    </Link>
                  </div>

                  <div className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-sm border border-black/5 dark:border-white/5">
                    <h3 className="text-lg font-bold text-text-light dark:text-white mb-4">Recent Entry</h3>
                    {lastEntry ? (
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0 bg-primary/10 dark:bg-primary/20 text-primary dark:text-card-accent-light rounded-full size-12 flex items-center justify-center">
                          <span className="material-symbols-outlined text-3xl">sentiment_satisfied</span>
                        </div>
                        <div>
                          <p className="font-bold text-text-light dark:text-white">
                            Feeling {lastEntry.status}
                          </p>
                          <p className="text-sm text-text-muted-light dark:text-text-muted-dark">{lastEntry.when}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-text-muted-light dark:text-text-muted-dark">
                        No entries yet. Log your mood to see it here.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
