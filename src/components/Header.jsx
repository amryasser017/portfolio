import './Header.css'

const links = [
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Header({ name }) {
  return (
    <header className="header">
      <div className="wrap header-row">
        <a className="header-name" href="#main">{name}</a>
        <nav aria-label="Main">
          <ul>
            {links.map(([label, href]) => (
              <li key={href}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
