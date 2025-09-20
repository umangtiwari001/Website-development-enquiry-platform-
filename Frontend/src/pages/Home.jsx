export const Home = () => {
  return (
    <>
      <main>
        <section className="section-hero">
          <div className="container grid grid-two-cols">
            
            {/* Hero Content */}
            <div className="hero-content">
              <p>Professional Web Solutions for Your Business</p>
              <h1>Welcome to Umang Websait</h1>
              <p>
                I create modern, responsive, and user-friendly websites to help
                your business grow. Whether you need a portfolio, e-commerce
                platform, or custom web app, I turn your ideas into reality.
              </p>
              <div className="btn btn-group">
                <a href="/contact"><button className="btn">connect now</button></a>
                <a href="/services"><button className="btn secondary-btn">learn more</button></a>
              </div>
             
            </div>

            {/* hero images*/}
         

        <div className="hero-image">
            <img src="/images/home.png" alt="coding together" width="500" height="500" />
        </div>
         

          </div>
        </section>
      </main>

      {/*2nd section */}
      <section className="section-analytics">
        <div className="container grid grid-four-cols">
        <div className="div1">
            <h2>50+</h2>
            <p>registerd companies</p>
        </div>
         <div className="div1">
            <h2>100,00</h2>
            <p>happy clients</p>
        </div>
         <div className="div1">
            <h2>500+</h2>
            <p>Well Know Developers</p>
        </div>
         <div className="div1">
            <h2>24/7</h2>
            <p>Service</p>
        </div>
        </div>
      </section>

      {/* 3rd section*/}

              <section className="section-hero">
          <div className="container grid grid-two-cols">

    {/* hero images*/}

         <div className="hero-image">
            <img src="/images/design.png" alt="coding together" width="600" height="800" />
        </div>
            
            {/* Hero Content */}
            <div className="hero-content">
              <p>Your Vision, Our Expertise</p>
              <h1>Transform Your Ideas Into Stunning Websites</h1>
              <p>
                I craft modern, responsive, and user-friendly websites that help your 
                business grow and stand out online. From portfolio sites to e-commerce 
                platforms and custom web applications, I bring your ideas to life with 
                clean code and captivating design.
                </p>
              <div className="btn btn-group">
                <a href="/contact"><button className="btn">connect now</button></a>
                <a href="/services"><button className="btn secondary-btn">learn more</button></a>
              </div>
             
            </div>
        </div>
    </section>
    </>
  );
};
