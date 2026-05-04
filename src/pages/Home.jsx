import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const stats = [
  { label: 'Verified users', value: '110M+' },
  { label: 'Countries supported', value: '100+' },
  { label: 'Trading volume', value: '$455B' },
  { label: 'Assets listed', value: '500+' },
]

export default function Home() {
  const { isAuthenticated } = useAuth()

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cb-blue/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 text-sm text-gray-400">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Trusted by millions worldwide
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl mx-auto">
            The easiest place to buy and sell crypto
          </h1>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Join over 110 million people using Coinbase to buy, sell, and manage their crypto portfolio.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/explore"
                className="px-8 py-4 bg-cb-blue hover:bg-blue-600 rounded-full font-display font-semibold text-lg transition-all hover:scale-105 active:scale-95"
              >
                Start trading →
              </Link>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-cb-blue hover:bg-blue-600 rounded-full font-display font-semibold text-lg transition-all hover:scale-105 active:scale-95"
                >
                  Get started for free
                </Link>
                <Link
                  to="/signin"
                  className="px-8 py-4 border border-white/20 hover:border-white/40 rounded-full font-display font-semibold text-lg transition-colors"
                >
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 bg-white/2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map(stat => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">The most trusted crypto platform</h2>
          <p className="text-gray-400 max-w-xl mx-auto">Everything you need to buy, sell, and manage your digital assets.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: '🔒',
              title: 'Secure by default',
              desc: '98% of crypto held in offline cold storage. USD balances covered by FDIC insurance up to $250K.'
            },
            {
              icon: '⚡',
              title: 'Instant transactions',
              desc: 'Buy and sell crypto instantly with your bank account, debit card, or wire transfer.'
            },
            {
              icon: '📊',
              title: 'Real-time data',
              desc: 'Track prices, charts, and your portfolio performance with professional-grade tools.'
            }
          ].map(feature => (
            <div key={feature.title} className="glass rounded-2xl p-8 hover:border-cb-blue/30 transition-colors">
              <div className="text-4xl mb-5">{feature.icon}</div>
              <h3 className="font-display text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cb-blue/20 to-blue-900/20 border border-cb-blue/20 p-12 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,82,255,0.15),transparent_70%)]" />
          <div className="relative">
            <h2 className="font-display text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">Create your account and start trading crypto in minutes.</p>
            <Link
              to="/signup"
              className="inline-block px-8 py-4 bg-cb-blue hover:bg-blue-600 rounded-full font-display font-semibold text-lg transition-all hover:scale-105"
            >
              Create free account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
