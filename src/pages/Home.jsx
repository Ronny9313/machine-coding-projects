import { Link } from 'react-router-dom'

const projects = [
  { title: 'Hello World', desc: 'Minimal starter project', to: '/hello-world' },
  { title: 'Snake Game', desc: 'Classic arcade game (coming soon)', to: '/snake' },
  { title: 'Tic Tac Toe', desc: 'Grid strategy game (coming soon)', to: '/tic-tac-toe' },
]

export default function Home() {
  return (
    <div className="grid">
      {projects.map((p) => (
        <Link key={p.title} to={p.to} className="card">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>
        </Link>
      ))}
    </div>
  )
}