import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Grid from '../components/Grid'

function Home() {
  return (
    <div className="bg-zinc-950">
      <Navbar />
      <Hero />
      <Grid />
    </div>
  )
}

export default Home