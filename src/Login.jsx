import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from './firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'

export default function Login() {
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      setLoading(true)
      const cred = await signInWithEmailAndPassword(auth, email, password)
  
      // Decide where to go based on Firestore role
      let dest = '/dashboard'
      try {
        const snap = await getDoc(doc(db, 'users', cred.user.uid))
        if (snap.exists() && (snap.data().role === 'Admin')) {
          dest = '/admin'
        }
      } catch (_) { /* if read fails, default to user dashboard */ }
  
      nav(dest)
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="font-display bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col">
      {/* BRAND HEADER */}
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

      {/* MAIN */}
      <main className="w-full grow">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex justify-center">
            <div className="w-full max-w-xl rounded-xl bg-card-light/80 dark:bg-card-dark/80 p-8 shadow-2xl backdrop-blur-md mt-2 sm:mt-6 lg:mt-8">
              <h1 className="text-white tracking-light text-center text-[36px] font-extrabold leading-tight pb-6">Welcome Back</h1>

              <form className="flex flex-col gap-4 px-2 py-2" onSubmit={onSubmit}>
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
                  <div className="relative w-full">
                    <input
                      className="form-input h-14 w-full rounded-lg border border-gray-300 dark:border-[#4d3663] bg-white dark:bg-[#261b32] p-[15px] pr-12
                                 text-base text-[#3c2a3f] dark:text-white placeholder:text-gray-400 dark:placeholder:text-[#ad95c6]
                                 focus:outline-0 focus:ring-2 focus:ring-[#301934] dark:focus:ring-[#731dc9]"
                      placeholder="Enter your password"
                      type={show ? 'text' : 'password'}
                      value={password}
                      onChange={e=>setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={()=>setShow(s=>!s)}
                      aria-label="Toggle password visibility"
                      className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 dark:text-[#ad95c6] hover:text-white"
                    >
                      <span className="material-symbols-outlined">{show ? 'visibility' : 'visibility_off'}</span>
                    </button>
                  </div>
                </label>

                {error && <p className="text-red-400 text-sm">{error}</p>}

                <div className="pt-4">
                  <button
                    disabled={loading}
                    className="flex h-14 w-full items-center justify-center rounded-lg bg-[#301934] text-white text-base font-bold hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-[#301934]"
                  >
                    {loading ? 'Logging In…' : 'Log In'}
                  </button>
                </div>
              </form>

              <p className="text-center text-sm text-[#ad95c6] py-4">
                New here? <Link className="font-medium text-[#301934] dark:text-[#731dc9] hover:underline" to="/signup">Create an account</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
