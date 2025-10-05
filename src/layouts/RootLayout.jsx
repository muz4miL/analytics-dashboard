export default function RootLayout({ children }) {
  return (
    <div className="min-h-screen text-gray-900 bg-brand-light">
      <header className="px-6 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold">My Analytics Dashboard</h1>
      </header>
      <main className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-3">
        {children}
      </main>
    </div>
  );
}
