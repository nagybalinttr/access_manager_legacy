export default function DashboardPage() {
  return (
    <div className="px-4 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Dashboard
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Categories
            </h2>
            <p className="text-gray-600">
              Manage your password categories
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Passwords
            </h2>
            <p className="text-gray-600">
              View and manage your passwords
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Security
            </h2>
            <p className="text-gray-600">
              Security insights and recommendations
            </p>
          </div>
        </div>
      </div>
    </div>
  )
} 