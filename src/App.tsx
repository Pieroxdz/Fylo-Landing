import Features from './components/Features'
import Header from './components/Header'
import Hero from './components/Hero'
import MoreInformation from './components/MoreInformation'
import Testimonials from './components/Testimonials'

function App() {

  return (
    <>
      <Header />
      <main className='bg-navy-900'>
        <Hero />
        <Features />
        <MoreInformation />
        <Testimonials />
      </main>
    </>
  )
}

export default App
