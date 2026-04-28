
import { leaderboard } from "@/lib/fake-leaderboard"

export default function Page() {
  return (
    <main style={{padding:20}}>
      <h1>BXH</h1>
      {leaderboard.map((u,i)=>(
        <div key={i}>{i+1}. {u.name} - {u.xp}</div>
      ))}
    </main>
  )
}
