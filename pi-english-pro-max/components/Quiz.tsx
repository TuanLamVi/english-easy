
"use client"
import { useState } from "react"

export default function Quiz({ lesson }) {
  const [i,setI]=useState(0)
  const [xp,setXP]=useState(0)
  const q=lesson.questions[i]

  function choose(opt){
    if(opt===q.answer) setXP(xp+lesson.xp)
    if(i<lesson.questions.length-1) setI(i+1)
    else alert("XP: "+xp)
  }

  return (
    <div>
      <p>{q.question}</p>
      {q.options.map(o=>(
        <button key={o} onClick={()=>choose(o)}>{o}</button>
      ))}
    </div>
  )
}
