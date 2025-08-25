'use client'

import React, { useState, useEffect } from 'react'
import { redirect } from 'next/navigation'

interface Redirect {
  id: string
  path: string
  url: string
  createdAt: string
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [loginAttempts, setLoginAttempts] = useState(0)
  const [isBlocked, setIsBlocked] = useState(false)
  const [redirects, setRedirects] = useState<Redirect[]>([])
  const [newPath, setNewPath] = useState('')
  const [newUrl, setNewUrl] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    // Check if user is blocked
    const blockTime = localStorage.getItem('adminBlockTime')
    const attempts = localStorage.getItem('adminAttempts')
    
    if (blockTime) {
      const blockTimestamp = parseInt(blockTime)
      const oneHourAgo = Date.now() - (60 * 60 * 1000)
      
      if (blockTimestamp > oneHourAgo) {
        setIsBlocked(true)
        setLoginAttempts(5)
      } else {
        localStorage.removeItem('adminBlockTime')
        localStorage.removeItem('adminAttempts')
      }
    }
    
    if (attempts) {
      setLoginAttempts(parseInt(attempts))
    }

    // Load existing redirects
    loadRedirects()
  }, [])

  const loadRedirects = async () => {
    try {
      const response = await fetch('/api/redirects')
      const data = await response.json()
      if (data.redirects) {
        setRedirects(data.redirects)
      }
    } catch (error) {
      console.error('Failed to load redirects:', error)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (isBlocked) {
      setError('Too many failed attempts. Please wait 1 hour.')
      return
    }

    if (password === 'Andreas') {
      setIsAuthenticated(true)
      localStorage.removeItem('adminAttempts')
      localStorage.removeItem('adminBlockTime')
      setLoginAttempts(0)
    } else {
      const newAttempts = loginAttempts + 1
      setLoginAttempts(newAttempts)
      localStorage.setItem('adminAttempts', newAttempts.toString())
      
      if (newAttempts >= 5) {
        setIsBlocked(true)
        localStorage.setItem('adminBlockTime', Date.now().toString())
        setError('Too many failed attempts. Access blocked for 1 hour.')
      } else {
        setError(`Incorrect password. ${5 - newAttempts} attempts remaining.`)
      }
    }
    setPassword('')
  }

  const handleAddRedirect = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!newPath || !newUrl) {
      setError('Please fill in both fields')
      return
    }

    try {
      const response = await fetch('/api/redirects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          path: newPath,
          url: newUrl,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Failed to add redirect')
        return
      }

      setNewPath('')
      setNewUrl('')
      setSuccess('Redirect added successfully!')
      loadRedirects() // Reload the list
    } catch (error) {
      setError('Failed to add redirect')
    }
  }

  const handleDeleteRedirect = async (id: string) => {
    try {
      const response = await fetch(`/api/redirects?id=${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const data = await response.json()
        setError(data.error || 'Failed to delete redirect')
        return
      }

      setSuccess('Redirect deleted successfully!')
      loadRedirects() // Reload the list
    } catch (error) {
      setError('Failed to delete redirect')
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full space-y-8">
          <div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Admin Access
            </h2>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isBlocked}
              />
            </div>
            
            {error && (
              <div className="text-red-600 text-sm text-center">{error}</div>
            )}
            
            <div>
              <button
                type="submit"
                disabled={isBlocked}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isBlocked ? 'Blocked for 1 hour' : 'Sign in'}
              </button>
            </div>
            
            <div className="text-center text-sm text-gray-500">
              Attempts: {loginAttempts}/5
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Redirect Manager</h1>
            <button
              onClick={() => setIsAuthenticated(false)}
              className="mt-2 text-sm text-red-600 hover:text-red-800"
            >
              Logout
            </button>
          </div>
          
          <div className="px-6 py-4">
            <form onSubmit={handleAddRedirect} className="space-y-4">
              <h2 className="text-lg font-medium text-gray-900">Add New Redirect</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Path (e.g., "example")
                  </label>
                  <div className="mt-1 flex rounded-md shadow-sm">
                    <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                      weigend.com/
                    </span>
                    <input
                      type="text"
                      className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="example"
                      value={newPath}
                      onChange={(e) => setNewPath(e.target.value)}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Redirect URL
                  </label>
                  <input
                    type="url"
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="https://example.com"
                    value={newUrl}
                    onChange={(e) => setNewUrl(e.target.value)}
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                Add Redirect
              </button>
            </form>
            
            {error && (
              <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            
            {success && (
              <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
                {success}
              </div>
            )}
          </div>
          
          <div className="px-6 py-4 border-t border-gray-200">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Existing Redirects</h2>
            
            {redirects.length === 0 ? (
              <p className="text-gray-500">No redirects configured yet.</p>
            ) : (
              <div className="space-y-4">
                {redirects.map((redirect) => (
                  <div key={redirect.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="font-medium text-gray-900">
                        weigend.com/{redirect.path}
                      </div>
                      <div className="text-sm text-gray-500">
                        → {redirect.url}
                      </div>
                      <div className="text-xs text-gray-400">
                        Created: {new Date(redirect.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteRedirect(redirect.id)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
