import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout, isLoggedIn } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="font-bold text-lg text-gray-800 tracking-tight">devblog</Link>
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <>
            <Link to="/posts/new" className="text-sm bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700 transition-colors">
              Write post
            </Link>
            <Link to="/dashboard" className="text-sm text-gray-500 hover:text-gray-800 transition-colors hidden sm:block">
              {user?.name || user?.email}
            </Link>
            <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login"    className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Sign in</Link>
            <Link to="/register" className="text-sm bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-700 transition-colors">Get started</Link>
          </>
        )}
      </div>
    </nav>
  )
}
