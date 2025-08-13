import "./App.css";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Client from "./sections/Client";
import Offer from "./sections/Offer";
import Portfolio from "./sections/Portfolio";
import Reviews from "./sections/Reviews";
import Cta from "./sections/Cta";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Client />
      <Offer />
      <Portfolio />
      <Reviews />
      <Cta />
      <Footer />
    </>
  );
}
