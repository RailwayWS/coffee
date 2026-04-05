import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ScrollTransition from './components/ScrollTransition';
import Menu from './components/Menu';
import Location from './components/Location';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ScrollTransition />
      <Menu />
      <Location />
      <Footer />
    </>
  );
}
