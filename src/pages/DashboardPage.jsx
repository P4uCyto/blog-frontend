import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function DashboardPage() {
  const { user }  = useAuth()
  const navigate  = useNavigate()
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.posts.getAll()
      .then(d => {
        const mine = (d.data || []).filter(p =>
          p.authorId === user?.id || p.author?.email === user?.email
        )
        setPosts(mine)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [user])

  const handleDelete = async (id) => {
    if (!confirm('Delete this post?')) return
    try {
      await api.posts.remove(id)
      setPosts(posts.filter(p => p.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Your posts</h1>
            <p className="text-gray-500 text-sm mt-1">{posts.length} post{posts.length !== 1 ? 's' : ''}</p>
          </div>
          <Link to="/posts/new" className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm hover:bg-gray-700 transition-colors">
            Write post
          </Link>
        </div>

        {loading && <p className="text-gray-400 text-sm text-center py-12">Loading...</p>}

        {!loading && posts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-sm mb-4">You haven't written any posts yet</p>
            <Link to="/posts/new" className="text-sm text-indigo-600 hover:underline">Write your first post</Link>
          </div>
        )}

        <div className="space-y-3">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl border border-gray-200 p-5 flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="font-semibold text-gray-800 truncate">{post.title}</h2>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date(post.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="flex gap-3 flex-shrink-0">
                <Link to={`/posts/${post.id}`}          className="text-xs text-gray-500 hover:text-gray-800">View</Link>
                <Link to={`/posts/${post.id}/edit`}     className="text-xs text-indigo-600 hover:underline">Edit</Link>
                <button onClick={() => handleDelete(post.id)} className="text-xs text-red-500 hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
