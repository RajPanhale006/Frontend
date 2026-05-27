// components/Navbar.tsx

import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 border-b">
      <Link href="/">Home</Link>

      <Link href="/news">News</Link>
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/dashboard/settings">Settings</Link>

    
    </nav>
  )
}