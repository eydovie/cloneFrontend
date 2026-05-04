export default function CryptoRow({ crypto, index }) {
  const isPositive = crypto.change24h >= 0

  return (
    <div className="flex items-center justify-between py-4 px-4 hover:bg-white/5 rounded-xl transition-colors cursor-pointer group">
      <div className="flex items-center gap-4">
        <span className="text-gray-600 text-sm w-6">{index + 1}</span>
        {crypto.image ? (
          <img
            src={crypto.image}
            alt={crypto.name}
            className="w-9 h-9 rounded-full object-cover bg-cb-gray"
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
          />
        ) : null}
        <div
          className="w-9 h-9 rounded-full bg-gradient-to-br from-cb-blue to-blue-400 flex items-center justify-center text-xs font-bold"
          style={{ display: crypto.image ? 'none' : 'flex' }}
        >
          {crypto.symbol?.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-sm group-hover:text-white transition-colors">{crypto.name}</p>
          <p className="text-gray-500 text-xs">{crypto.symbol}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-sm">
          ${typeof crypto.price === 'number' ? crypto.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : crypto.price}
        </p>
        <p className={`text-xs font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}{typeof crypto.change24h === 'number' ? crypto.change24h.toFixed(2) : crypto.change24h}%
        </p>
      </div>
    </div>
  )
}
