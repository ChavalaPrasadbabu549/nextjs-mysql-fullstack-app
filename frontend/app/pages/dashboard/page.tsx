export default function Dashboard() {
  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Welcome back to your overview.</p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          { label: 'Total Jobs', value: '12', color: 'bg-blue-500' },
          { label: 'Applications', value: '45', color: 'bg-purple-500' },
          { label: 'Interviews', value: '3', color: 'bg-green-500' },
        ].map((stat) => (
          <div key={stat.label} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center space-x-4">
              <div className={`w-3 h-12 rounded-full ${stat.color}`} />
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
