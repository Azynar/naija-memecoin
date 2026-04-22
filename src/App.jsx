import Hero from './components/Hero'
import About from './components/About'
import Tokenomics from './components/Tokenomics'
import Roadmap from './components/Roadmap'
import Community from './components/Community'
import Footer from './components/Footer'
import Marquee from './components/Marquee'
import Gallery from './components/Gallery'

function App() {
  return (
    <div className="grain">
      <Hero />
      <Marquee /> 
      <About />
      <Marquee />
      <Gallery />
      <Marquee />
      <Tokenomics/>
      <Marquee />
      <Roadmap />
      <Marquee />
      <Community />
      <Footer/>
    </div>
  )
}

export default App