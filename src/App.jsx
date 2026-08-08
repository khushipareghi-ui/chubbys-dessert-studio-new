import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import FeaturedDesserts from "./components/FeaturedDesserts/FeaturedDesserts";
import OrderNow from "./components/OrderNow/OrderNow";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import Gallery from "./components/Gallery/Gallery";
import VisitUs from "./components/VisitUs/VisitUs";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedDesserts />
      <OrderNow />
      <About />
      <Testimonials />
      <Gallery />
      <VisitUs />
      <Footer />
    </>
  );
}

export default App;