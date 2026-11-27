export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">
            Simple Blog
          </h1>

          <nav className="space-x-6">
            <a href="/blog" className="hover:text-blue-600">
              Blog Home
            </a>
            <a href="/about" className="hover:text-blue-600">
              About
            </a>
            <a href="/categories" className="hover:text-blue-600">
              Categories
            </a>
          </nav>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold mb-4">
          Welcome to Simple Blog
        </h2>

        <p className="text-gray-600 text-lg mb-10">
          Explore tutorials, ideas, and articles about web development.
        </p>

        <div className="bg-blue-100 border border-blue-300 rounded-xl p-8 mb-12">
          <p className="text-blue-600 font-semibold mb-2">
            Featured Post
          </p>

          <h3 className="text-2xl font-bold mb-3">
            Getting Started with Next.js
          </h3>

          <p className="text-gray-700 mb-4">
            Learn how to build modern web applications using Next.js.
          </p>

          <a
            href="/blog/nextjs-routing"
            className="text-blue-700 font-semibold hover:underline"
          >
            Read Featured Article →
          </a>
        </div>

        <h2 className="text-2xl font-bold mb-6">
          Latest Blog Posts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-white border rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-3">
              Next.js Routing
            </h3>

            <p className="text-gray-600 mb-4">
              Understand how routing works in Next.js applications.
            </p>

            <a
              href="/blog/nextjs-routing"
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More →
            </a>
          </article>

          <article className="bg-white border rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-3">
              Server Components
            </h3>

            <p className="text-gray-600 mb-4">
              Learn about React Server Components and their benefits.
            </p>

            <a
              href="/blog/post-server-components"
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More →
            </a>
          </article>

          <article className="bg-white border rounded-xl p-6 shadow-sm">
            <h3 className="text-xl font-bold mb-3">
              API Basics
            </h3>

            <p className="text-gray-600 mb-4">
              Explore APIs and how web applications communicate.
            </p>

            <a
              href="/blog/api-basics"
              className="text-blue-600 font-semibold hover:underline"
            >
              Read More →
            </a>
          </article>
        </div>
      </section>

      <footer className="text-center py-6 text-gray-500 border-t">
        © 2026 Simple Blog. Built with Next.js.
      </footer>
    </main>
  );
}