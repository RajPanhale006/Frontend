import React from "react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ 
    slug: string;
  }>;
}) {

  const { slug } = await params;

  const posts = {
    react: {
      title: "React Guide",
      content: "React is a JavaScript library.",
    },

    nextjs: {
      title: "Next.js Guide",
      content: "Next.js is a React framework.",
    },
  };

  const post =
    posts[slug as keyof typeof posts];

  if (!post) {
    return (
      <main className="p-6">
        <h1>Post Not Found</h1>
      </main> 
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">
        {post.title}
      </h1>

      <p className="mt-4 text-lg">
        {post.content}
      </p>
    </main>
  );
}