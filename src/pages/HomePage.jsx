import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../services/api'
import Navbar from '../components/Navbar'

export default function HomePage() {
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [search,  setSearch]  = useState('')
  const [error,   setError]   = useState('')

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(true)
      api.posts.getAll({ search })
        .then(d => setPosts(d.data || []))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false))
    }, 300)
    return () => clearTimeout(t)
  }, [search])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">All posts</h1>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search posts..."
            className="mt-4 w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
          />
        </div>

        {error   && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {loading && <p className="text-gray-400 text-sm text-center py-12">Loading posts...</p>}

        {!loading && posts.length === 0 && (
          <p className="text-gray-400 text-sm text-center py-12">
            {search ? `No posts matching "${search}"` : 'No posts yet. Be the first to write one!'}
          </p>
        )}

        <div className="space-y-4">
          {posts.map(post => (
            <Link
              key={post.id}
              to={`/posts/${post.id}`}
              className="block bg-white rounded-2xl border border-gray-200 p-5 hover:border-gray-400 transition-all group"
            >
              <h2 className="text-lg font-semibold text-gray-800 group-hover:text-black mb-1 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                {post.body?.slice(0, 160)}{post.body?.length > 160 ? '...' : ''}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>{post.author?.name || post.author?.email || 'Anonymous'}</span>
                <span>·</span>
                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  )
}
