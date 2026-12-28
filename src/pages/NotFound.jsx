import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="page-message">
      <h1>This page doesn't exist</h1>
      <p>
        <Link to="/">Go to the portfolio</Link>
      </p>
    </main>
  )
}
