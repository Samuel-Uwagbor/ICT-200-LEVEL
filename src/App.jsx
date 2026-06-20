import './App.css'
import './components/Hero.css'
import Navbar from './components/Navbar.jsx'
import Skills from './components/Skills.jsx'
import Hero from './components/Hero.jsx'

function App() {
  return (
    <>
       <Navbar name='Samuel' />
        <Hero
         name="Samuel Uwagbor"
            title="Product Manager"
            bio="I'm an aspiring Product Manager passionate about building products that solve real problems for real people. I'm currently on a learning journey — developing my skills in user research, product strategy, and roadmap planning. I'm eager to bring fresh ideas and a problem-solving mindset to a team where I can grow and make an impact."
        />
          <Skills />

    </>
  )
}

export default App
