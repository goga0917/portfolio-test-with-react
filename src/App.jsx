import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Statistic from "./components/Statistic";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="max-w-screen-xl mx-auto">
      <section className="bg-[#094556] pb-32">
        <Navbar />
        <Hero />
      </section>
      <Statistic />
      <Services />
      <Portfolio />
      <Testimonial />
      <Footer />
    </div>
  );
}

export default App;
