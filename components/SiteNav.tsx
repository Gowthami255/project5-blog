import Link from "next/link";

export default function SiteNav() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          Simple Blog
        </Link>

        <nav className="flex gap-6 text-gray-700 font-medium">
          <Link href="/blog" className="hover:text-blue-600">
            Blog Home
          </Link>

          <Link href="/about" className="hover:text-blue-600">
            About
          </Link>

          <Link href="/categories" className="hover:text-blue-600">
            Categories
          </Link>
        </nav>
      </div>
    </header>
  );
}