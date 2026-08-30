import About from './sections/About'
import Contact from './sections/Contact'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Navbar from './components/Navbar'
import './index.css'
function App() {
    return (
      <>
          <Navbar/>
          <About/>
          <Projects/>
          <Skills/>
          <Contact/>
      </>
    )
      
}

export default App
