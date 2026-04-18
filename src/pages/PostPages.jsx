import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { api } from '../services/api'
import Navbar from '../components/Navbar'

function PostForm({ initial = {}, onSubmit, loading, error, submitLabel }) {
  const [title, setTitle] = useState(initial.title || '')
  const [body,  setBody]  = useState(initial.body  || '')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ title, body })
  }

  const inputCls = 'w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-red-600 text-sm bg-red-50 px-3 py-2 rounded-lg border border-red-200">{error}</p>}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
        <input className={inputCls} value={title} onChange={e => setTitle(e.target.value)} placeholder="Post title" required autoFocus />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Content *</label>
        <textarea
          className={inputCls}
          value={body}
          onChange={e => setBody(e.target.value)}
          rows={16}
          placeholder="Write your post here..."
          required
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-700 disabled:opacity-50 transition-colors"
      >
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export function NewPostPage() {
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (form) => {
    setError('')
    setLoading(true)
    try {
      const post = await api.posts.create(form)
      navigate(`/posts/${post.id}`)
    } catch (err) { setError(err.message) }
    finally       { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/" className="text-gray-400 hover:text-gray-600 text-sm">← Back</Link>
          <h1 className="text-xl font-semibold text-gray-800">New post</h1>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          <PostForm onSubmit={handleSubmit} loading={loading} error={error} submitLabel="Publish post" />
        </div>
      </main>
    </div>
  )
}

export function EditPostPage() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const [initial, setInitial] = useState(null)
  const [loading, setLoading] = useState(false)
  const [fetching,setFetching]= useState(true)
  const [error,   setError]   = useState('')

  useEffect(() => {
    api.posts.getOne(id)
      .then(setInitial)
      .catch(e => setError(e.message))
      .finally(() => setFetching(false))
  }, [id])

  const handleSubmit = async (form) => {
    setError('')
    setLoading(true)
    try {
      await api.posts.update(id, form)
      navigate(`/posts/${id}`)
    } catch (err) { setError(err.message) }
    finally       { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to={`/posts/${id}`} className="text-gray-400 hover:text-gray-600 text-sm">← Back to post</Link>
          <h1 className="text-xl font-semibold text-gray-800">Edit post</h1>
        </div>
        <div className="bg-white rounded-2xl border border-gray-200 p-6">
          {fetching
            ? <p className="text-sm text-gray-400 text-center py-8">Loading...</p>
            : <PostForm initial={initial} onSubmit={handleSubmit} loading={loading} error={error} submitLabel="Save changes" />
          }
        </div>
      </main>
    </div>
  )
}
