import { useState } from 'react'

const o = ['Rock', 'Paper', 'Scissors']

function App() {
  const [w, sw] = useState(0)
  const [l, sl] = useState(0)
  const [s, ss] = useState(0)
  const [u, su] = useState(null)
  const [c, sc] = useState(null)
  const [r, sr] = useState('')
  const [h, sh] = useState([])

  const p = (v) => {
    const cv = o[Math.floor(Math.random() * o.length)]
    
    su(v)
    sc(cv)

    let cr = ''

    if (v === cv) {
      cr = "Tie!"
      sr(cr)
      ss(0)
    } else if (
      (v === 'Rock' && cv === 'Scissors') ||
      (v === 'Paper' && cv === 'Rock') ||
      (v === 'Scissors' && cv === 'Paper')
    ) {
      cr = 'Win!'
      sr(cr)
      sw(prev => prev + 1)
      ss(prev => prev + 1)
    } else {
      cr = 'Lose!'
      sr(cr)
      sl(prev => prev + 1)
      ss(0)
    }

    sh(prev => [{ u: v, c: cv, r: cr }, ...prev].slice(0, 15))
  }

  const rs = () => {
    sw(0)
    sl(0)
    ss(0)
    su(null)
    sc(null)
    sr('')
    sh([])
  }

  return (
    <main>
      <h1>RPS GAME</h1>
      <p>WIN: {w} | LOSE: {l} | STRK: {s}</p>
      
      <section>
        {o.map((v) => (
          <button key={v} onClick={() => p(v)}>
            {v}
          </button>
        ))}
      </section>

      <div>
        <p>USER: {u || '?'}</p>
        <p>COMP: {c || '?'}</p>
        <h2>{r}</h2>
      </div>

      <div>
        <h3>HIST:</h3>
        <ul>
          {h.map((i, x) => (
            <li key={x}>U:{i.u} | C:{i.c} | {i.r}</li>
          ))}
        </ul>
      </div>

      <button onClick={rs}>
        Reset
      </button>
    </main>
  )
}

export default App
