// src/Reports.jsx
import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore'
import { db } from './firebase.js'
import { useAuth } from './AuthContext.jsx'
import { getRuleForMood } from './moodRules.js'

export default function Reports() {
  const { user } = useAuth()
  const [entries, setEntries] = useState([]) // last 21
  const [loading, setLoading] = useState(true)
  const [topMood, setTopMood] = useState(null) // this now represents top mentalStatus

  // Fallback mapping: old raw mood -> 5 mental status categories
  function mapRawMoodToStatus(raw) {
    const m = (raw || '').toLowerCase()

    // Stable
    if (
      ['calm', 'happy', 'energetic', 'focused', 'emotionally balanced', 'stable'].includes(m)
    ) {
      return 'Stable'
    }

    // Stressed
    if (
      [
        'anxious',
        'overwhelmed',
        'withdrawn',
        'preoccupied',
        'pre-occupied',
        'moodswings',
        'irritated',
        'confused',
        'racing thoughts',
        'obsessive thoughts',
        'stressed',
      ].includes(m)
    ) {
      return 'Stressed'
    }

    // Burnt Out
    if (
      [
        'low energy',
        'mentally fatigued',
        'disengaged',
        'apathetic',
        'difficulty concentrating',
        'burnt out',
      ].includes(m)
    ) {
      return 'Burnt Out'
    }

    // Depressed
    if (['depressed', 'hopeless'].includes(m)) {
      return 'Depressed'
    }

    // Manic
    if (['impulsive', 'overly energetic', 'manic'].includes(m)) {
      return 'Manic'
    }

    // default bucket
    return 'Stable'
  }

  useEffect(() => {
    if (!user) return
    async function fetchMoods() {
      setLoading(true)
      try {
        const moodsRef = collection(db, 'users', user.uid, 'moods')
        const q = query(moodsRef, orderBy('createdAt', 'desc'), limit(21))
        const snap = await getDocs(q)
        const data = snap.docs.map((d) => {
          const v = d.data()
          const statusFromBackend = v.mentalStatus
          const rawMood = v.mood
          const derivedStatus = statusFromBackend || mapRawMoodToStatus(rawMood)

          return {
            id: d.id,
            mentalStatus: derivedStatus || 'Stable',
            note: v.note || '',
            createdAt: v.createdAt?.toDate
              ? v.createdAt.toDate()
              : v.createdAtLocal
              ? new Date(v.createdAtLocal)
              : null,
          }
        })
        setEntries(data)

        // compute top mentalStatus
        const counter = {}
        data.forEach((e) => {
          const s = e.mentalStatus
          if (!s) return
          counter[s] = (counter[s] || 0) + 1
        })
        let best = null
        Object.keys(counter).forEach((s) => {
          if (!best || counter[s] > counter[best]) best = s
        })
        setTopMood(best)
      } catch (err) {
        console.error('Error fetching moods:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchMoods()
  }, [user])

  // NAV styling
  const navBase = 'text-sm font-medium leading-normal transition-opacity'
  const navInactive = 'text-text-light dark:text-text-dark opacity-70 hover:opacity-100'
  const navActive = 'text-primary dark:text-white hover:opacity-80'
  const navClass = ({ isActive }) => `${navBase} ${isActive ? navActive : navInactive}`

  // download html
  function handleDownload() {
    const moodRule = topMood ? getRuleForMood(topMood) : null

    const rowsHtml =
      entries.length === 0
        ? `<tr><td colspan="3" class="py-4 px-6 text-sm text-gray-600">No mood entries yet.</td></tr>`
        : entries
            .map((e, idx) => {
              const d = e.createdAt ? e.createdAt.toLocaleDateString() : `Entry ${idx + 1}`
              const status = e.mentalStatus || 'Stable'
              return `
              <tr class="${idx % 2 === 1 ? 'bg-violet-50/50' : 'bg-white'}">
                <td class="py-4 px-6 align-top text-sm font-medium text-gray-700 whitespace-nowrap">${d}</td>
                <td class="py-4 px-6 align-top text-sm font-medium text-gray-700 whitespace-nowrap">${status}</td>
                <td class="py-4 px-6 align-top text-sm text-gray-600">${e.note || ''}</td>
              </tr>
            `
            })
            .join('')

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>My Personalized Mood Report</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<style>
  body { font-family: 'Inter', sans-serif; }
  @media print {
    body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  }
</style>
</head>
<body class="bg-[#f7f6f8]">
  <main class="px-4 sm:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
    <div class="w-full max-w-4xl bg-white rounded-xl shadow-lg border border-gray-200 p-8 sm:p-12">
      <!-- HEADER (same MindWell style) -->
      <header class="text-center border-b border-gray-200 pb-6">
        <div class="flex items-center justify-center gap-3 text-[#731dc9] mb-2">
          <span class="material-symbols-outlined" style="font-family: 'Material Symbols Outlined';"></span>
          <h2 class="text-2xl font-bold">MindWell</h2>
        </div>
        <h1 class="text-gray-900 text-3xl sm:text-4xl font-black tracking-[-0.033em]">
          My Personalized Mood Report
        </h1>
      </header>

      ${
        moodRule
          ? `
        <div class="mt-6 mb-6 bg-violet-50 rounded-lg px-6 py-4 text-center">
          <p class="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">Overall mood summary</p>
          <p class="text-lg font-semibold text-gray-900">${moodRule.title}</p>
          <p class="text-sm text-gray-600 mt-1">${moodRule.followup}</p>
        </div>
      `
          : ''
      }

      <div class="mt-4">
        <h2 class="text-gray-800 text-sm font-medium uppercase tracking-wider mb-4">Mood History Log (last ${
          entries.length
        } entries)</h2>
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead class="bg-violet-50 border-b border-t border-gray-200">
              <tr>
                <th class="py-3 px-6 text-xs font-semibold text-gray-500 uppercase">Date</th>
                <th class="py-3 px-6 text-xs font-semibold text-gray-500 uppercase">Mood</th>
                <th class="py-3 px-6 text-xs font-semibold text-gray-500 uppercase">Personal Note</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </div>

      <footer class="text-center pt-6 border-t border-gray-200 mt-6">
        <p class="text-gray-600 italic">Be kind to yourself 💛. Every feeling matters.</p>
      </footer>
    </div>
  </main>
</body>
</html>
    `.trim()

    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'mindwell-mood-report.html'
    a.click()
    URL.revokeObjectURL(url)
  }

  const moodRule = topMood ? getRuleForMood(topMood) : null

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen flex flex-col">
      {/* top bar to match dashboard */}
      <header className="sticky top-0 z-10 w-full bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-gray-300/50 dark:border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4 text-primary dark:text-white">
              <div className="text-2xl">
                <span className="material-symbols-outlined">self_improvement</span>
              </div>
              <h2 className="text-primary dark:text-white text-xl font-bold">MindWell</h2>
            </div>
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
            <div
              className="size-10 rounded-full bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCHxXEInK5-ujeZgwDRlHS-ree9WQOiUenJLsZNYmiueMvHctoe3W5kafq6Mz9ksoQSGkHWUcgy6K-Rg5FKiT6A4_j-tuJwGd3pCh8DCoK7ClYgxm5OWOTTvZPIzeVD6TzJmrvKVfgPfp8NfNrwef5e8tIffycUuFMQQV6OQIcmgE1rJuA4pr5ZQKM38tKDn5PCiNE2zMhAAs-n0qkfCtpEcbsw9z5ZsRWBmnd6PmG1HxMhVQ2GIWjhwzx7fL9_ePbCVBjsqzb0zsEo")',
              }}
            />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex-1 w-full">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-text-light dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">
              My Mood Report
            </h1>
            <p className="text-text-muted-light dark:text-text-muted-dark text-lg font-normal leading-normal">
              Last 21 entries
            </p>
          </div>

          {moodRule && (
            <div className="bg-white/5 dark:bg-white/5 rounded-2xl p-5 border border-white/10">
              <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">Overall mood summary</p>
              <p className="text-lg font-semibold text-white">{moodRule.title}</p>
              <p className="text-sm text-text-muted-dark mt-1">{moodRule.followup}</p>
            </div>
          )}

          <div className="bg-card-light/5 dark:bg-card-dark p-6 md:p-8 rounded-2xl shadow-sm border border-black/5 dark:border-white/5">
            <div className="flex items-center justify-between mb-6 gap-4">
              <h2 className="text-text-light dark:text-white text-xl font-bold leading-tight">Mood History List</h2>
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 bg-[#4a45a3] hover:bg-[#3b3791] px-6 py-2 rounded-lg text-white font-semibold"
              >
                <span className="material-symbols-outlined text-lg">download</span>
                Download Report
              </button>
            </div>

            {loading ? (
              <p className="text-text-muted-light dark:text-text-muted-dark">Loading…</p>
            ) : entries.length === 0 ? (
              <p className="text-text-muted-light dark:text-text-muted-dark">You have not logged any moods yet.</p>
            ) : (
              <div className="overflow-x-auto -mx-4 md:mx-0">
                <table className="min-w-full divide-y divide-gray-700/20">
                  <thead>
                    <tr>
                      <th className="py-3 px-4 text-left text-xs font-medium text-text-muted-dark uppercase tracking-wider">
                        Date
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-text-muted-dark uppercase tracking-wider">
                        Mood
                      </th>
                      <th className="py-3 px-4 text-left text-xs font-medium text-text-muted-dark uppercase tracking-wider">
                        Short note
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700/10">
                    {entries.map((e, idx) => (
                      <tr key={e.id || idx}>
                        <td className="py-4 px-4 text-sm text-white">
                          {e.createdAt ? e.createdAt.toLocaleString() : '—'}
                        </td>
                        <td className="py-4 px-4 text-sm text-white">{e.mentalStatus}</td>
                        <td className="py-4 px-4 text-sm text-text-muted-dark">{e.note || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <p className="text-center text-text-muted-light dark:text-text-muted-dark">
            Be kind to yourself 💛. Every feeling matters.
          </p>
        </div>
      </main>
    </div>
  )
}
