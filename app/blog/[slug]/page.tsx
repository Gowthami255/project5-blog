import Link from "next/link";
import { posts } from "@/lib/posts";
import { notFound } from "next/navigation";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};
export const instant = false;
export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;

  const post = posts.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link
          href="/blog"
          className="text-blue-600 font-medium hover:underline"
        >
          ← Back to Blog
        </Link>

        <h1 className="text-4xl font-bold text-gray-800 mt-8 mb-4">
          {post.title}
        </h1>

        <p className="text-lg text-gray-600 mb-10">
          {post.summary}
        </p>

        <div className="space-y-6 text-gray-700 leading-8">
          {post.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-12 border-t pt-6">
          <Link
            href="/blog"
            className="text-blue-600 font-semibold hover:underline"
          >
            ← View All Posts
          </Link>
        </div>
      </article>
    </main>
  );
}