import React, { useState } from "react";
import "./App.css";
import { Link } from "react-router-dom";
import radLogo from "./assets/rad-logo.png";
import landingPageImage from "./assets/landing page.png";
import questionImage from "./assets/question.png";

function App() {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [navOpen, setNavOpen] = useState(false);

  return (
    
      <header className="header">
        <div className="container header-content">
          <img src={radLogo} alt="Radiant Nepal Logo" className="logo" />
          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span className="hamburger"></span>
            <span className="hamburger"></span>
            <span className="hamburger"></span>
          </button>
          <nav className={`nav${navOpen ? " nav-open" : ""}`}>
            <Link to="/" onClick={() => setNavOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setNavOpen(false)}>About Us</Link>
            <a href="services.php" onClick={() => setNavOpen(false)}>Services</a>
            <a href="bod.php" onClick={() => setNavOpen(false)}>BOD</a>
            <a href="gallery.php" onClick={() => setNavOpen(false)}>Gallery</a>
            <a href="contact-us.php" onClick={() => setNavOpen(false)}>Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero-wrapper">
        <div className="container hero">
          <div className="hero-text">
            <h1>Complete IT Solutions</h1>
            <p>Web, Software, Graphics & Digital Services for Businesses in Nepal</p>
          </div>
        </div>
        <div className="hero-slide">
          <img src={landingPageImage} alt="Hero" className="hero-image" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="container about">
        <div className="text-section">
          <h2>Welcome</h2>
          <p id="about-text" className={isCollapsed ? "collapsed" : ""}>
            Radiant InfoTech Nepal (P.) Ltd. can help turn ideas into action. Providing
            technology solutions for 10 years, RITN has been serving small and medium-sized
            businesses, institutions, and government agencies in and out of Nepal.
            <br />
            <br />
            Like many service providers, RITN's background and expertise is fully on web
            development, tailored Software Development providing a full range of Web & Desktop
            Solutions.
            <br />
            <br />
            We believe that Information technologies will greatly shape our new way of thinking
            and doing. It breaks our traditional boundaries of time and space, enabling us to
            bring information and content globally and instantly. Growing rapidly both on
            technology and in popularity, many things done in the old ways are changing their
            course to the electronic way.
            <br />
            <br />
            With our experiences, we serve best in the field of Information technology with our
            strengths in programming in different languages such as ASP, Java (J2EE), PHP and
            database designing and implementation in different Database management systems such
            as MSSQL Server, MySQL, Oracle, etc. and Website Design, Hosting & Domain Name
            Registration.
            <br />
            <br />
            Unlike most others, we also have in-depth knowledge and experience in Networking &
            hardware maintenance and support; especially we serve corporate clients.
            <br />
            <br />
            <em>
              "Rule number one: The customer is always right. Rule number two: If the customer is
              wrong, see rule number one!"
            </em>{" "}
            — Steve Leonard
            <br />
            <br />
            <strong>Our Mission</strong>
            <br />
            <br />
            We measure our success by your satisfaction. In the rapidly changing high-technology
            world, many companies measure success only in terms of revenue growth, quarterly
            earnings, and market share. RITN deals in the high web-based technology world of
            modern information and business management.
            <br />
            <br />
            Short-term growth and closing a business agreement at any cost is not what RITN is
            all about. We are truly concerned about our clients' business, especially about
            quality and value. Our values are simple but dynamic.
            <br />
            <br />
            We work with our clients for the long-term to help achieve their goals. Our goal is
            to help people, businesses, organizations, and governments to develop solid,
            functional, and beneficial information sharing & implementation of various
            commercial, social, and economical concepts through web technology.
            <br />
            <br />
            RITN is built on founding principles of honesty, fairness, quality, dedication, and
            results.
          </p>
          <button id="read-more-btn" onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? "Read More" : "Read Less"}
          </button>
        </div>
        <div className="image-section">
          <img src={questionImage} alt="Radiant InfoTech" />
        </div>
      </section>

      {/* SERVICES & CLIENTS */}
      <section className="container show">
        <div className="services">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">Web Design & Development</div>
            <div className="service-card">Domain Registration & Hosting</div>
            <div className="service-card">eCommerce Solutions</div>
            <div className="service-card">CMS & SEO</div>
            <div className="service-card">Multimedia Development</div>
            <div className="service-card">G Suite Cloud Partner</div>
          </div>
        </div>

        <div className="clients">
          <h2>Our Clients</h2>
          <div className="clients-logos">
            <img
              src="https://radiantnepal.com/images/clientlogo/1.jpg"
              alt="CAN"
            />
            <img
              src="https://radiantnepal.com/images/clientlogo/2.jpg"
              alt="Nepal Olympic Committee"
            />
            <img
              src="https://radiantnepal.com/images/clientlogo/3.jpg"
              alt="Metlife Alico"
            />
            <img
              src="https://radiantnepal.com/images/clientlogo/4.jpg"
              alt="Beema Samiti"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-content">
          <img
            className="footer-image"
            src="https://radiantnepal.com/images/rad-bot-logo.jpg"
            alt="Radiant Infotech Nepal"
          />
          <nav className="footer-nav">
            <a href="index.php">Home</a>
            <a href="about-us.php">About Us</a>
            <a href="services.php">Services</a>
            <a href="participations.php">Participations</a>
            <a href="our-team.php">Our Team</a>
            <a href="contact-us.php">Contact</a>
          </nav>
        </div>
        <p>&copy; 2003–2025 Radiant Infotech Nepal. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
