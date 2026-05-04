import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          <div>
            <h3 className="text-sm font-display font-semibold mb-4 text-gray-400 uppercase tracking-wider">Company</h3>
            <ul className="space-y-3">
              {['About', 'Careers', 'Affiliates', 'Blog'].map(item => (
                <li key={item}><Link to="/" className="text-sm text-gray-500 hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-display font-semibold mb-4 text-gray-400 uppercase tracking-wider">Products</h3>
            <ul className="space-y-3">
              {['Buy & Sell', 'Exchange Pro', 'Crypto Card', 'Earn'].map(item => (
                <li key={item}><Link to="/" className="text-sm text-gray-500 hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-display font-semibold mb-4 text-gray-400 uppercase tracking-wider">Learn</h3>
            <ul className="space-y-3">
              {['What is Bitcoin?', 'What is Ethereum?', 'What is DeFi?', 'Crypto basics'].map(item => (
                <li key={item}><Link to="/" className="text-sm text-gray-500 hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-display font-semibold mb-4 text-gray-400 uppercase tracking-wider">Support</h3>
            <ul className="space-y-3">
              {['Help Center', 'Contact Us', 'Privacy', 'Terms'].map(item => (
                <li key={item}><Link to="/" className="text-sm text-gray-500 hover:text-white transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer banner */}
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-center">
          <p className="text-yellow-400 text-xs leading-relaxed">
            ⚠️ <strong>Demo Project Disclaimer:</strong> This is a student project built for educational purposes only. It is not affiliated with, endorsed by, or connected to Coinbase Inc. in any way. Do <strong>not</strong> enter real personal information, real passwords, or real financial data on this site.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8 gap-4">
          <span className="font-display font-bold text-lg">Crypto App</span>
          <p className="text-sm text-gray-600">© {new Date().getFullYear()} Student Demo Project — Not affiliated with Coinbase Inc.</p>
        </div>
      </div>
    </footer>
  )
}
