import { useState, useEffect } from 'react'
import axios from 'axios'
import CryptoRow from '../components/crypto/CryptoRow'
import { API_URL } from '../context/AuthContext'

const TABS = ['All Assets', 'Top Gainers', 'New Listings']

// Fallback mock data if API is not available
const MOCK_CRYPTOS = [
  { _id: '1', name: 'Bitcoin', symbol: 'BTC', price: 67432.50, change24h: 2.34, image: 'https://assets.coingecko.com/coins/images/1/small/bitcoin.png' },
  { _id: '2', name: 'Ethereum', symbol: 'ETH', price: 3521.80, change24h: 1.87, image: 'https://assets.coingecko.com/coins/images/279/small/ethereum.png' },
  { _id: '3', name: 'Solana', symbol: 'SOL', price: 178.40, change24h: 5.21, image: 'https://assets.coingecko.com/coins/images/4128/small/solana.png' },
  { _id: '4', name: 'Cardano', symbol: 'ADA', price: 0.58, change24h: -1.42, image: 'https://assets.coingecko.com/coins/images/975/small/cardano.png' },
  { _id: '5', name: 'Polygon', symbol: 'MATIC', price: 0.92, change24h: 3.67, image: 'https://assets.coingecko.com/coins/images/4713/small/matic-token-icon.png' },
  { _id: '6', name: 'Chainlink', symbol: 'LINK', price: 18.75, change24h: -0.83, image: 'https://assets.coingecko.com/coins/images/877/small/chainlink-new-logo.png' },
]

export default function Explore() {
  const [activeTab, setActiveTab] = useState(0)
  const [cryptos, setCryptos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const endpoints = ['/crypto', '/crypto/gainers', '/crypto/new']

  useEffect(() => {
    fetchCryptos()
  }, [activeTab])

  const fetchCryptos = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await axios.get(`${API_URL}${endpoints[activeTab]}`)
      const data = res.data.data || res.data
      setCryptos(Array.isArray(data) ? data : MOCK_CRYPTOS)
    } catch {
      // Use mock data if API is not available
      let mock = [...MOCK_CRYPTOS]
      if (activeTab === 1) mock = mock.filter(c => c.change24h > 0).sort((a, b) => b.change24h - a.change24h)
      setCryptos(mock)
      setError('Using demo data — connect your backend to see live data.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="font-display text-4xl font-bold mb-2">Explore assets</h1>
        <p className="text-gray-400">Browse and discover all available cryptocurrencies.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-8 bg-cb-gray rounded-2xl p-1.5 w-fit">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === i
                ? 'bg-cb-blue text-white shadow-lg'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-400 text-sm">
          ⚠️ {error}
        </div>
      )}

      {/* Table */}
      <div className="glass rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-600 w-6">#</span>
            <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Name</span>
          </div>
          <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Price / 24h</span>
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <div className="w-8 h-8 border-2 border-cb-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : cryptos.length === 0 ? (
          <div className="py-20 text-center text-gray-500">No cryptocurrencies found.</div>
        ) : (
          <div className="divide-y divide-white/5">
            {cryptos.map((crypto, i) => (
              <CryptoRow key={crypto._id || i} crypto={crypto} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
