import React from 'react'
import { useAuth } from './AuthContext.jsx'

export default function AdminDashboard() {
  const { user, signOut } = useAuth()
  const adminName = user?.displayName || (user?.email?.split('@')[0] || 'Admin')

  return (
    <div className="bg-background-light dark:bg-background-dark font-display">
      <div className="flex h-screen w-full">
        {/* SideNavBar */}
        <aside className="flex w-64 flex-col bg-white dark:bg-[#1a1221] border-r border-gray-200 dark:border-gray-800">
          <div className="flex h-full flex-col justify-between p-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 p-2">
                <span className="material-symbols-outlined text-primary text-3xl">sentiment_very_satisfied</span>
                <h1 className="text-karry dark:text-white text-xl font-bold">MindWell</h1>
              </div>

              <div className="flex flex-col gap-2 pt-4">
                <a className="flex items-center gap-3 rounded-lg bg-primary/20 dark:bg-[#362546] px-3 py-2 text-primary dark:text-white" href="#">
                  <span className="material-symbols-outlined">dashboard</span>
                  <p className="text-sm font-medium leading-normal">Dashboard</p>
                </a>
                <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20" href="#">
                  <span className="material-symbols-outlined">group</span>
                  <p className="text-sm font-medium leading-normal">Student Data</p>
                </a>
                <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20" href="#">
                  <span className="material-symbols-outlined">rule</span>
                  <p className="text-sm font-medium leading-normal">Rules Engine</p>
                </a>
                <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20" href="#">
                  <span className="material-symbols-outlined">description</span>
                  <p className="text-sm font-medium leading-normal">Reports</p>
                </a>
                <a className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20" href="#">
                  <span className="material-symbols-outlined">settings</span>
                  <p className="text-sm font-medium leading-normal">Settings</p>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex gap-3 items-center border-t border-gray-200 dark:border-gray-800 pt-4">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD2KBESYhTJRUyICZLWZAzLdU3h9H8KB596ckFcJgYhkPchvoLOC6CxvyB26JalY4cDVM9I7v_yOgTfq1uqOS1bNFiFaBUq6veHTLOeXawGpOHFRiW7mMZqmX23u0vlTqFw0PPHXqhR7gsaRDuWPkrJ-N0jvTF6ublgbPr8oZNIlZfNg-GVjsRiUSOlnX6Kh_S3ZBKsvVNnOuwtI0hnpGP1B2Tj4FbMrQJh71KJ1SNZSAiGuhJzAJNRczFOiulBwllxTY7VWJHkM3S7")' }}
                />
                <div className="flex flex-col">
                  <h1 className="text-karry dark:text-white text-base font-medium leading-normal">{adminName}</h1>
                  <p className="text-gray-500 dark:text-[#ad95c6] text-sm font-normal leading-normal">Administrator</p>
                </div>
              </div>
              <button
                onClick={signOut}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-karry dark:text-white/70 hover:bg-primary/10 dark:hover:bg-primary/20 mt-2"
              >
                <span className="material-symbols-outlined">logout</span>
                <p className="text-sm font-medium leading-normal">Logout</p>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 md:p-8">
            {/* PageHeading & Chips */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <p className="text-karry dark:text-white text-4xl font-black leading-tight tracking-[-0.033em]">Dashboard</p>
              <div className="flex gap-3 overflow-x-auto">
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-[#362546] pl-4 pr-2 border border-gray-200 dark:border-transparent">
                  <p className="text-karry dark:text-white text-sm font-medium leading-normal">Last 24 hours</p>
                  <span className="material-symbols-outlined text-karry dark:text-white text-base">expand_more</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-[#362546] pl-4 pr-2 border border-gray-200 dark:border-transparent">
                  <p className="text-karry dark:text-white text-sm font-medium leading-normal">Last 7 days</p>
                  <span className="material-symbols-outlined text-karry dark:text-white text-base">expand_more</span>
                </button>
                <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-[#362546] pl-4 pr-2 border border-gray-200 dark:border-transparent">
                  <p className="text-karry dark:text-white text-sm font-medium leading-normal">Last 30 days</p>
                  <span className="material-symbols-outlined text-karry dark:text-white text-base">expand_more</span>
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1a1221] p-6 border border-gray-200 dark:border-[#4d3663]">
                <p className="text-karry dark:text-white text-base font-medium leading-normal">Active Users Today</p>
                <p className="text-karry dark:text-white tracking-light text-3xl font-bold leading-tight">1,204</p>
                <p className="text-[#0bda73] text-base font-medium leading-normal">+2.5%</p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1a1221] p-6 border border-gray-200 dark:border-[#4d3663]">
                <p className="text-karry dark:text-white text-base font-medium leading-normal">Mood Entries (24h)</p>
                <p className="text-karry dark:text-white tracking-light text-3xl font-bold leading-tight">856</p>
                <p className="text-[#0bda73] text-base font-medium leading-normal">+5.1%</p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl bg-white dark:bg-[#1a1221] p-6 border border-gray-200 dark:border-[#4d3663]">
                <p className="text-karry dark:text-white text-base font-medium leading-normal">Flagged Entries</p>
                <p className="text-karry dark:text-white tracking-light text-3xl font-bold leading-tight">42</p>
                <p className="text-[#fa6f38] text-base font-medium leading-normal">-1.8%</p>
              </div>
            </div>

            {/* Analytics */}
            <h2 className="text-karry dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em] pt-8 pb-4">Analytics</h2>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 rounded-xl bg-white dark:bg-[#1a1221] p-6 border border-gray-200 dark:border-[#4d3663]">
                <p className="text-karry dark:text-white text-lg font-semibold">Weekly Activity</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Number of mood entries over the last 7 days.</p>
                <div className="mt-4 h-64 flex items-center justify-center">
                  <img className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCy63ZzA5R4Y8CTXC9eqDMse3AdGeekJuAc_SMwluVcjUHBtvou14yFKJMgHvCKojUI2-oSSIikdWPHALlqd7xEdVcEvtPy-ZVeUB50GbP4tB_lhGhStNjS5ef35tHV97emRuU6jCbiMAwwvQWUnuh-8RpeUQ2-TAZzwSPt1vOhZoI9RDMZlxTxDr2De82pH7Ec5Oa6e-WF2gZHkZEE8goedyddH1HpwOFyQl15Z_-25EtQpIXQcDpBYPLhNNK3cU4WDkQA4v6D0MYl" alt="" />
                </div>
              </div>
              <div className="lg:col-span-2 rounded-xl bg-white dark:bg-[#1a1221] p-6 border border-gray-200 dark:border-[#4d3663]">
                <p className="text-karry dark:text-white text-lg font-semibold">Mood Distribution</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Breakdown of reported moods.</p>
                <div className="mt-4 h-64 flex items-center justify-center">
                  <img className="w-full h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj2rBma8hn9GEqGumVBhog6iHXFC7lm30fy4xk18CKKHhGsmv7UI-SEsud3C3FfKIqPnDRZ3jOPuImxtVlwUfqYaCndBDZG_dbepXxaep-GtEjatGu7r43u-ed1YAM5UeFeh9mtx8OICCMkp56ThsWB7iP8o27_q33i6grogWOV9NkpvdLi1ucqcjageQtqxHwQ7ewQkvdoAf1rAQrl9TueiByt64APX8uQk838IisDouPtszXdK-xTYflib6BLzYApssfrLHue3Rr" alt="" />
                </div>
              </div>
            </div>

            {/* Recent Rules */}
            <div className="flex items-center justify-between pt-8 pb-4">
              <h2 className="text-karry dark:text-white text-[22px] font-bold leading-tight tracking-[-0.015em]">Recent Rules</h2>
              <button className="flex h-9 items-center justify-center gap-x-2 rounded-lg bg-dark-purple px-4 py-2">
                <span className="material-symbols-outlined text-white text-base">add_circle</span>
                <p className="text-white text-sm font-medium leading-normal">Create New Rule</p>
              </button>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#1a1221] border border-gray-200 dark:border-[#4d3663] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700/20">
                    <tr>
                      <th className="px-6 py-3" scope="col">Rule Name</th>
                      <th className="px-6 py-3" scope="col">Trigger Condition</th>
                      <th className="px-6 py-3" scope="col">Status</th>
                      <th className="px-6 py-3 text-right" scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200 dark:border-[#4d3663]">
                      <td className="px-6 py-4 font-medium text-karry dark:text-white">Consecutive Low Mood</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Mood 'Sad' for 3 days</td>
                      <td className="px-6 py-4"><span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">Active</span></td>
                      <td className="px-6 py-4 text-right">
                        <a className="font-medium text-primary dark:text-primary/80 hover:underline" href="#">Edit</a>
                      </td>
                    </tr>
                    <tr className="border-b border-gray-200 dark:border-[#4d3663]">
                      <td className="px-6 py-4 font-medium text-karry dark:text-white">High Stress Reported</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Stress level &gt; 8</td>
                      <td className="px-6 py-4"><span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">Active</span></td>
                      <td className="px-6 py-4 text-right">
                        <a className="font-medium text-primary dark:text-primary/80 hover:underline" href="#">Edit</a>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-medium text-karry dark:text-white">Anxiety Spike</td>
                      <td className="px-6 py-4 text-gray-600 dark:text-gray-300">Mood 'Anxious' with tag 'exams'</td>
                      <td className="px-6 py-4"><span className="inline-flex items-center rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300">Inactive</span></td>
                      <td className="px-6 py-4 text-right">
                        <a className="font-medium text-primary dark:text-primary/80 hover:underline" href="#">Edit</a>
                      </td>
                    </tr>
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
