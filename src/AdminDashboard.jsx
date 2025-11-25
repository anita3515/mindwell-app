// src/AdminDashboard.jsx
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext.jsx'
import { db } from './firebase.js'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'

function statusBadgeClasses(status) {
  const s = (status || '').toLowerCase()

  if (s === 'stable') {
    return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
  }
  if (s === 'stressed') {
    return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
  }
  if (s === 'burnt out' || s === 'burnt-out') {
    return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300'
  }
  if (s === 'depressed') {
    return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
  }
  if (s === 'manic') {
    // red as requested
    return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
  }
  if (s === 'no data') {
    return 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-200'
  }
  // fallback
  return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
}

export default function AdminDashboard() {
  const { user, signOut } = useAuth()
  const nav = useNavigate()

  const adminName =
    user?.displayName || (user?.email?.split('@')[0] || 'Admin')

  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)

  // LOAD ALL STUDENTS + THEIR LATEST MENTAL STATUS
  useEffect(() => {
    if (!user) return

    async function loadStudents() {
      setLoading(true)
      try {
        // 1) get all user docs
        const usersSnap = await getDocs(collection(db, 'users'))

        const usersList = usersSnap.docs
          .map((d) => {
            const v = d.data() || {}
            return {
              uid: d.id,
              name: v.name || v.email || 'Unknown user',
              email: v.email || '',
              role: v.role || 'User',
            }
          })
          // admin should only see students, not themselves as admin row
          .filter((u) => u.role !== 'Admin')

        const rows = []

        // 2) for each user, get their latest mood entry
        for (const u of usersList) {
          const moodsRef = collection(db, 'users', u.uid, 'moods')
          const q = query(moodsRef, orderBy('createdAt', 'desc'), limit(1))
          const moodsSnap = await getDocs(q)

          let status = 'No data'
          if (!moodsSnap.empty) {
            const v = moodsSnap.docs[0].data() || {}
            // new model: mentalStatus; older data may only have mood
            status = v.mentalStatus || v.mood || 'Unknown'
          }

          rows.push({
            uid: u.uid,
            name: u.name,
            status,
          })
        }

        setStudents(rows)
      } catch (err) {
        console.error('Error loading students for admin dashboard:', err)
      } finally {
        setLoading(false)
      }
    }

    loadStudents()
  }, [user])

  // LOGOUT HANDLER – should take you back to /login
  async function handleLogout() {
    try {
      await signOut()
      nav('/login', { replace: true })
    } catch (e) {
      console.error('Logout error:', e)
    }
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="flex h-screen w-full">
        {/* SIDEBAR */}
        <aside className="flex w-64 flex-col bg-white dark:bg-[#1a1221] border-r border-gray-200 dark:border-gray-800">
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex flex-col gap-4">
              {/* MindWell brand – matching other dashboards */}
              <div className="flex items-center gap-3 p-2">
                <span className="material-symbols-outlined text-primary text-3xl">
                  self_improvement
                </span>
                <h1 className="text-primary dark:text-white text-xl font-bold">
                  MindWell
                </h1>
              </div>

              {/* Only one nav item: Student Dashboard */}
              <div className="flex flex-col gap-2 pt-4">
                <div className="flex items-center gap-3 rounded-lg bg-primary/20 dark:bg-[#362546] px-3 py-2 text-primary dark:text-white">
                  <span className="material-symbols-outlined">group</span>
                  <p className="text-sm font-medium leading-normal">
                    Student Dashboard
                  </p>
                </div>
              </div>
            </div>

            {/* Admin info + logout */}
            <div className="flex flex-col gap-1">
              <div className="flex gap-3 items-center border-t border-gray-200 dark:border-gray-800 pt-4">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                  data-alt="Admin avatar placeholder image"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD2KBESYhTJRUyICZLWZAzLdU3h9H8KB596ckFcJgYhkPchvoLOC6CxvyB26JalY4cDVM9I7v_yOgTfq1uqOS1bNFiFaBUq6veHTLOeXawGpOHFRiW7mMZqmX23u0vlTqFw0PPHXqhR7gsaRDuWPkrJ-N0jvTF6ublgbPr8oZNIlZfNg-GVjsRiUSOlnX6Kh_S3ZBKsvVNnOuwtI0hnpGP1B2Tj4FbMrQJh71KJ1SNZSAiGuhJzAJNRczFOiulBwllxTY7VWJHkM3S7")',
                  }}
                />
                <div className="flex flex-col">
                  <h1 className="text-karry dark:text-white text-base font-medium leading-normal">
                    {adminName}
                  </h1>
                  <p className="text-gray-500 dark:text-[#ad95c6] text-sm font-normal leading-normal">
                    Administrator
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20 mt-2"
              >
                <span className="material-symbols-outlined">logout</span>
                <p className="text-sm font-medium leading-normal">Logout</p>
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            {/* Header */}
            <div className="flex items-center justify-between pb-4">
              <h2 className="text-karry dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">
                Student Dashboard
              </h2>
            </div>

            {/* Table */}
            <div className="rounded-xl bg-white dark:bg-[#1a1221] border border-gray-200 dark:border-[#4d3663] overflow-hidden">
              <div className="overflow-x-auto flex justify-center">
                <table className="min-w-[600px] w-full max-w-4xl text-center">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700/20">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-center">
                        Student Name
                      </th>
                      <th scope="col" className="px-6 py-3 text-center">
                        Current Emotional State
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {loading ? (
                      <tr>
                        <td
                          colSpan={2}
                          className="px-6 py-6 text-sm text-gray-500 dark:text-gray-400"
                        >
                          Loading students…
                        </td>
                      </tr>
                    ) : students.length === 0 ? (
                      <tr>
                        <td
                          colSpan={2}
                          className="px-6 py-6 text-sm text-gray-500 dark:text-gray-400"
                        >
                          No students found yet.
                        </td>
                      </tr>
                    ) : (
                      students.map((s) => (
                        <tr
                          key={s.uid}
                          className="border-b border-gray-200 dark:border-[#4d3663]"
                        >
                          <td className="px-6 py-4 font-medium text-karry dark:text-white">
                            {s.name}
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusBadgeClasses(
                                s.status
                              )}`}
                            >
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
