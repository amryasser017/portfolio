import './Navbar.css';

function Navbar() {
    return (
        <div className="navbar">
            <a href="#about" className="home">Amr Yasser</a>
            <div className="sections">
                <a href="#about">About Me</a>
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
            </div>

        </div>
    )
}

export default Navbar