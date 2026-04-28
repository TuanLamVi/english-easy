
"use client"
import { lessons } from "@/lib/lesson-data"
import Quiz from "@/components/Quiz"

export default function Learn() {
  return (
    <main style={{padding:20}}>
      <h1>Học</h1>
      {lessons.map(l => (
        <div key={l.id}>
          <h2>{l.title}</h2>
          <Quiz lesson={l}/>
        </div>
      ))}
    </main>
  )
}
