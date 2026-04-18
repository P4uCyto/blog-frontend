import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function PostDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isLoggedIn } = useAuth()
  const [post,    setPost]    = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  useEffect(() => {
    api.posts.getOne(id)
      .then(setPost)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleDelete = async () => {
    if (!confirm('Delete this post?')) return
    try {
      await api.posts.remove(id)
      navigate('/')
    } catch (err) {
      alert(err.message)
    }
  }

  const isAuthor = isLoggedIn && post && (
    post.authorId === user?.id || post.author?.email === user?.email
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10">
        <Link to="/" className="text-sm text-gray-400 hover:text-gray-600 mb-6 inline-block">← All posts</Link>

        {loading && <p className="text-gray-400 text-sm text-center py-12">Loading...</p>}
        {error   && <p className="text-red-500 text-sm">{error}</p>}

        {post && (
          <article className="bg-white rounded-2xl border border-gray-200 p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-3 leading-tight">{post.title}</h1>

            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>{post.author?.name || post.author?.email || 'Anonymous'}</span>
                <span>·</span>
                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              {isAuthor && (
                <div className="flex gap-3">
                  <Link to={`/posts/${id}/edit`} className="text-sm text-indigo-600 hover:underline">Edit</Link>
                  <button onClick={handleDelete} className="text-sm text-red-500 hover:underline">Delete</button>
                </div>
              )}
            </div>

            <div className="prose prose-gray max-w-none">
              {post.body?.split('\n').map((para, i) =>
                para.trim()
                  ? <p key={i} className="text-gray-700 leading-relaxed mb-4">{para}</p>
                  : <br key={i} />
              )}
            </div>
          </article>
        )}
      </main>
    </div>
  )
}
