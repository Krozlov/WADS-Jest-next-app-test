export default function Dashboard() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold text-green-600 mb-4">Welcome!</h1>
      <p className="text-gray-600">You are now logged in.</p>
      <a
        href="/"
        className="mt-6 inline-block text-blue-600 hover:underline"
      >
        Logout
      </a>
    </div>
  )
}
