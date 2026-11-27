import Link from "next/link";
import { BlogPost } from "@/lib/posts";

type BlogCardProps = {
  post: BlogPost;
};

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <h2 className="text-xl font-bold text-gray-800 mb-3">
        {post.title}
      </h2>

      <p className="text-gray-600 mb-5">
        {post.summary}
      </p>

      <Link
        href={`/blog/${post.slug}`}
        className="text-blue-600 font-semibold hover:underline"
      >
        Read More →
      </Link>
    </article>
  );
}