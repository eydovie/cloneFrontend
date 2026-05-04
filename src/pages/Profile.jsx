import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '??'

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'N/A'

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-4xl font-bold mb-8">Your Profile</h1>

      {/* Avatar & name card */}
      <div className="glass rounded-3xl p-8 mb-6">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-gradient-to-br from-cb-blue to-blue-400 rounded-full flex items-center justify-center font-display text-2xl font-bold flex-shrink-0">
            {initials}
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">{user?.name}</h2>
            <p className="text-gray-400 text-sm mt-1">{user?.email}</p>
            <span className="inline-block mt-2 text-xs px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
              ✓ Verified account
            </span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="glass rounded-3xl p-8 mb-6">
        <h3 className="font-display text-lg font-semibold mb-6">Account details</h3>
        <div className="space-y-5">
          {[
            { label: 'Full name', value: user?.name },
            { label: 'Email address', value: user?.email },
            { label: 'Account ID', value: user?.id ? `#${user.id.slice(-8).toUpperCase()}` : 'N/A' },
            { label: 'Member since', value: memberSince },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <span className="text-sm text-gray-500">{item.label}</span>
              <span className="text-sm font-medium">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div className="glass rounded-3xl p-8 mb-8">
        <h3 className="font-display text-lg font-semibold mb-4">Security</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Password</p>
            <p className="text-xs text-gray-500 mt-0.5">Keep your account secure with a strong password</p>
          </div>
          <span className="text-xs text-gray-500">••••••••</span>
        </div>
      </div>

      <button
        onClick={handleLogout}
        className="w-full py-3.5 border border-red-500/30 hover:border-red-500/60 text-red-400 hover:text-red-300 rounded-xl font-medium transition-colors"
      >
        Sign out of account
      </button>
    </div>
  )
}
