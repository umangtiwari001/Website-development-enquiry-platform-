import { useAuth } from "../store/auth";
export const About = () => {
  const {user}=useAuth();
  return (
    <section className="about-section">
      <div className="container about-container">
        {/* Left Side - Text */}
        <div className="about-text">
        <p>Welcom , {user ? `${user.username} to our website`:` to our website`}</p> 
          <h2>Why Choose Us?</h2>
          <p>
            Hello! I’m Umang, a passionate web developer who creates modern,
            responsive, and user-friendly websites. My goal is to help businesses
            grow online by turning ideas into reality.
          </p>
          <p>
            I specialize in Web Development, E-commerce Platforms, Portfolio
            Websites, and Custom Web Applications. With attention to detail and
            a focus on user experience, I deliver websites that not only look
            great but also perform flawlessly.
          </p>
          <p>
            Let’s work together to build your online presence and take your
            business to the next level!
          </p>
          <div className="btn btn-group">
            <a href="/contact">
              <button className="btn">connect now</button>
            </a>
            <a href="/services">
              <button className="btn secondary-btn">learn more</button>
            </a>
          </div>
        </div>

        {/* Right Side - Image */}
        <div className="about-image">
          <img src="/images/about.png" alt="About me" width="500" height="500" />
        </div>
      </div>

      {/* 2nd Section - Analytics */}
      <div className="section-analytics">
        <div className="container grid grid-four-cols">
          <div className="div1">
            <h2>50+</h2>
            <p>Company Registers</p>
          </div>

          <div className="div1">
            <h2>2+</h2>
            <p>Projects Done</p>
          </div>

          <div className="div1">
            <h2>10+</h2>
            <p>Happy Clients</p>
          </div>

          <div className="div1">
            <h2>650k+</h2>
            <p>YouTube Subscribers</p>
          </div>
        </div>
      </div>
    </section>
  );
};


