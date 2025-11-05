import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth, db } from './firebase'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'

export default function Signup() {
  const nav = useNavigate()
  const [role, setRole] = useState('User')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (!name.trim()) return setError('Please enter your name.')
    try {
      setLoading(true)
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName: name.trim() })
      await setDoc(doc(db, 'users', cred.user.uid), {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        role,
        createdAt: new Date()
      })
      nav('/dashboard')
    } catch (err) {
      setError(err.message || 'Sign up failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col">
      {/* BRAND HEADER — not absolute, so it never overlaps */}
      <header className="w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3 text-2xl font-bold text-white">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#301934]">
              <span className="material-symbols-outlined">spa</span>
            </div>
            <span>MindWell</span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="w-full grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex justify-center">
            {/* Card is centered and pushed down slightly from the header */}
            <div className="w-full max-w-xl rounded-xl bg-card-light/80 dark:bg-card-dark/80 p-8 shadow-2xl backdrop-blur-md mt-2 sm:mt-6 lg:mt-8">
              <h1 className="text-white tracking-light text-center text-[36px] font-extrabold leading-tight pb-6">
                Create Your Account
              </h1>

              {/* Role switch (visual only—backend will gate real admin creation) */}
              <div className="flex px-2 py-2 mb-4">
                <div className="flex h-12 w-full items-center justify-center rounded-lg bg-gray-200/60 dark:bg-[#362546] p-1">
                  <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-3
                    ${role==='User' ? 'bg-white dark:bg-[#261b32] text-[#3c2a3f] dark:text-white shadow' : 'text-gray-600 dark:text-[#ad95c6]'}`}>
                    <span className="truncate">User</span>
                    <input
                      type="radio"
                      name="role"
                      className="invisible w-0"
                      checked={role==='User'}
                      onChange={()=>setRole('User')}
                    />
                  </label>
                  <label className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-lg px-3
                    ${role==='Admin' ? 'bg-white dark:bg-[#261b32] text-[#3c2a3f] dark:text-white shadow' : 'text-gray-600 dark:text-[#ad95c6]'}`}>
                    <span className="truncate">Admin</span>
                    <input
                      type="radio"
                      name="role"
                      className="invisible w-0"
                      checked={role==='Admin'}
                      onChange={()=>setRole('Admin')}
                    />
                  </label>
                </div>
              </div>

              <p className="text-center text-sm text-[#ad95c6] mb-2 px-4">
                Choose Admin only if your institution gave you admin access.
              </p>

              <form className="flex flex-col gap-4 px-2 py-2" onSubmit={onSubmit}>
                <label className="flex flex-col w-full">
                  <p className="text-white text-base font-medium pb-2">Name</p>
                  <input
                    className="form-input h-14 rounded-lg border border-gray-300 dark:border-[#4d3663] bg-white dark:bg-[#261b32] p-[15px]
                               text-base text-[#3c2a3f] dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#ad95c6]
                               focus:outline-0 focus:ring-2 focus:ring-[#301934] dark:focus:ring-[#731dc9]"
                    placeholder="Enter your name"
                    value={name}
                    onChange={e=>setName(e.target.value)}
                  />
                </label>

                <label className="flex flex-col w-full">
                  <p className="text-white text-base font-medium pb-2">Email</p>
                  <input
                    className="form-input h-14 rounded-lg border border-gray-300 dark:border-[#4d3663] bg-white dark:bg-[#261b32] p-[15px]
                               text-base text-[#3c2a3f] dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#ad95c6]
                               focus:outline-0 focus:ring-2 focus:ring-[#301934] dark:focus:ring-[#731dc9]"
                    placeholder="Enter your email"
                    type="email"
                    value={email}
                    onChange={e=>setEmail(e.target.value)}
                  />
                </label>

                <label className="flex flex-col w-full">
                  <p className="text-white text-base font-medium pb-2">Password</p>
                  <input
                    className="form-input h-14 rounded-lg border border-gray-300 dark:border-[#4d3663] bg-white dark:bg-[#261b32] p-[15px]
                               text-base text-[#3c2a3f] dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#ad95c6]
                               focus:outline-0 focus:ring-2 focus:ring-[#301934] dark:focus:ring-[#731dc9]"
                    placeholder="Enter your password"
                    type="password"
                    value={password}
                    onChange={e=>setPassword(e.target.value)}
                  />
                </label>

                {error && <p className="text-red-400 text-sm">{error}</p>}

                <div className="pt-4">
                  <button
                    disabled={loading}
                    className="flex h-14 w-full items-center justify-center rounded-lg bg-[#301934] text-white text-base font-bold hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-[#301934]"
                  >
                    {loading ? 'Signing Up…' : 'Sign Up'}
                  </button>
                </div>
              </form>

              <p className="text-center text-sm text-[#ad95c6] py-4">
                Have an account? <Link className="font-medium text-[#301934] dark:text-[#731dc9] hover:underline" to="/login">Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
