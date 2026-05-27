export default function DocsPage({
  params,
}: {
  params: {
    slug?: string[]
  }
}) {

  const slug = params.slug || []

  let content

  if (slug.length === 0) {
    content = "Welcome to Docs Home"
  }

  else if (slug[0] === "react") {
    content = "This is React Documentation"
  }

  else if (
    slug[0] === "react" &&
    slug[1] === "hooks"
  ) {
    content = "This is React Hooks Documentation"
  }

  else if (
    slug[0] === "react" &&
    slug[1] === "hooks" &&
    slug[2] === "useState"
  ) {
    content = "This is useState Documentation"
  }

  else {
    content = "Documentation Not Found"
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Docs App</h1>

      <p>
        Current Path:
        {" "}
        {slug.join(" / ") || "home"}
      </p>

      <h2>{content}</h2>
    </div>
  )
}