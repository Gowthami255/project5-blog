import { posts } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import SiteNav from "@/components/SiteNav";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <SiteNav />

      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Blog Home
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          Explore our latest articles on web development and technology.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}