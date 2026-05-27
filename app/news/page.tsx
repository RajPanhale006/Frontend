import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className="flex flex-col gap-2">
        <Link href="/news/first">
      First News
        </Link>

        <Link href="/news/second">
   Second News
        </Link>
      </div>
  )
}

export default page
