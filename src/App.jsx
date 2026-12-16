import Navbar from './components/navbar'

import './App.css'
import Hero from './components/Hero'
import Services from './components/services'
import Doctor from './components/doctor'
import Appointment from './components/Appointment'
import Testimonials from './components/Testimonal'
import Contact from './components/contact'
import Footer from './components/footer'

function App() {
 

  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Doctor />
      <Appointment />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}

export default App
