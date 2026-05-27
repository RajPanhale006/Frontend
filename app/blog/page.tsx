import Link from "next/link";

export default function BlogPage() {
  return (
    <main className="p-4">
      <h1 className="text-3xl mb-4">
        Blog Page
      </h1>

      <div className="flex flex-col gap-2">
        <Link href="/blog/react">
          React Post
        </Link>

        <Link href="/blog/nextjs">
          Next.js Post
        </Link>
      </div>
    </main>
  );
}