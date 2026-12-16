
import Navbar from "./components/navbar";
import Hero from "./components/Hero";
import Services from "./components/services";
import Doctor from "./components/doctor";
import Appointment from "./components/Appointment";
import Testimonials from "./components/Testimonal";
import Contact from "./components/contact";
import Footer from "./components/footer";
import clinic from "./config/clinic";
import "./App.css";

function App() {
 const themeStyles = {
  "--primary": clinic.theme.primary,
  "--secondary": clinic.theme.secondary,
  "--accent": clinic.theme.accent,
  "--background": clinic.theme.background,
  "--text": clinic.theme.text,
};
  return (
    <div style={themeStyles}>
      <Navbar />
      <Hero />
      <Services />
      <Doctor />
      <Testimonials />
      <Appointment />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
