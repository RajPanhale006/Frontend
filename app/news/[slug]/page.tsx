import React from "react";

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{
    slug: string;
  }>;
}) {

  const { slug } = await params;

  const newss = {
first: {
      title: "This is the first news",
      content: "First News",
    },

    second: {
      title: "This is the second News",
      content: "Second News",
    },
  };

  const news =
    newss[slug as keyof typeof newss];

  if (!news) {
    return (
      <main className="p-6">
        <h1>News Not Found</h1>
      </main>  
    );
  }

  return (
    <main className="p-6">
      <h1 className="text-4xl font-bold">
        {news.title}
      </h1>

      <p className="mt-4 text-lg">
        {news.content}
      </p>
    </main>
  );
}