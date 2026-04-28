
"use client"
import Link from "next/link"

export default function Home() {
  return (
    <main style={{padding:20}}>
      <h1>🚀 English Pro Max</h1>
      <Link href="/learn"><button>Học</button></Link><br/><br/>
      <Link href="/leaderboard"><button>BXH</button></Link><br/><br/>
      <Link href="/profile"><button>Hồ sơ</button></Link>
    </main>
  )
}
