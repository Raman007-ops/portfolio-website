import './styles/global.css';
import Nav from './components/nav/nav';
import Hero from './sections/hero/hero';
import About from './sections/about/about';
import WhatIDo from './sections/what-i-do/what-i-do';
import Cta from './sections/cta/cta';
import Recruiters from './sections/recruiters/recruiters';
import Contact from './sections/contact/contact';
import Footer from './components/footer/footer';

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <WhatIDo />
      <Cta />
      <Recruiters />
      <Contact />
      <Footer />
    </>
  );
}

export default App;