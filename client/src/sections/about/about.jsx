import './about.css';

function About() {
  return (
    <section id="about" className="section section-dark">
      <div className="container">
        <div className="about-grid">
          <div className="about-words">
            <h2 className="about-word"><span>WHO I AM</span>raman. backend developer from kolkata. i build whole backends: auth, databases, real-time stuff, the lot.</h2>
            <h2 className="about-word"><span>WHAT I DO</span>i build the part of your software nobody sees but everybody feels. when it works, you forget it's there. that's the goal.</h2>
            <h2 className="about-word"><span>HOW I WORK</span>scope first. small milestones. honest updates. tested code. docs you can actually read. i don't ghost.</h2>
          </div>
          <div className="about-columns">
            <div className="about-column">
              <h3>hiring me for your business?</h3>
              <ul>
                <li>i tell you the scope and price before i write a line of code</li>
                <li>you see progress in small milestones, not one big reveal at the end</li>
                <li>i test what i build, so it doesn't break on day 2</li>
                <li>you get the code and the docs. no hostage situations.</li>
                <li>i reply fast. reply time: 24 hours.</li>
              </ul>
            </div>
            <div className="about-column">
              <h3>hiring me for your team?</h3>
              <ul>
                <li>backend-first: apis, auth, databases, business logic</li>
                <li>node.js · typescript · express · nestjs</li>
                <li>postgresql · mongodb · redis · cassandra</li>
                <li>btech cs '26, sister nivedita university, kolkata</li>
              </ul>
              <a href="#recruiters" className="about-link">see my work ↓</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;