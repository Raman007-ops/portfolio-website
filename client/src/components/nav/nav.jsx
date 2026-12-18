import './nav.css';

function Nav() {
  return (
    <nav className="nav" aria-label="Main navigation">
      <div className="container">
        <a href="#top" className="nav-wordmark">RAMANPATRA</a>
        <ul className="nav-links">
          <li><a href="#about">about</a></li>
          <li><a href="#what-i-do">what i do</a></li>
          <li><a href="#recruiters">recruiters</a></li>
          <li><a href="#contact">contact</a></li>
        </ul>
        <a href="#contact" className="nav-btn">let's talk</a>
      </div>
    </nav>
  );
}

export default Nav;