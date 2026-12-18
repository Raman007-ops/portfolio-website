import './hero.css';

function Hero() {
  return (
    <section id="top" className="section section-dark">
      <div className="container">
        <div className="hero-content">
          <img
            className="hero-portrait"
            src="/images/portrait.jpg"
            alt="Raman profile portrait"
            width={200}
          />
          <h1 className="hero-title">i build the software your business runs on.</h1>
          <p className="hero-supporting">hey, i'm raman. i build websites, inventory + billing systems and lead tools for businesses. less chaos, more customers.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">let's build something →</a>
            <a href="#recruiters" className="btn btn-secondary">i'm a recruiter 👀</a>
          </div>
          <div className="hero-availability">
            <span>● open to work</span>
            <span>jobs · internships · freelance</span>
            <span>based in kolkata, india</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;