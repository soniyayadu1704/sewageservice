export default function Hero() {
  return (
    <section className="hero-section">

      <div
        id="heroCarousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
        data-bs-interval="2000"
      >

        {/* LEFT BUTTON */}

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* RIGHT BUTTON */}

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

        {/* SLIDES */}

        <div className="carousel-inner">

          {/* FIRST SLIDE */}

          <div className="carousel-item active">

            <div className="hero-slide">

              <img
                src="/sewage1.jpg"
                alt="sewage"
                className="hero-image"
              />

              <div className="overlay"></div>

              <div className="hero-content">

                <h1 className="display-2 fw-bold">
                  Professional Sewage Services
                </h1>

                <p className="lead mt-4">
                  Fast and affordable drainage cleaning solutions.
                </p>

                <div className="mt-4">

                  <button className="btn btn-warning btn-lg rounded-pill px-5">
                    Book Service
                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* SECOND SLIDE */}

          <div className="carousel-item">

            <div className="hero-slide">

              <img
                src="/sewage2.jpg"
                alt="sewage"
                className="hero-image"
              />

              <div className="overlay"></div>

              <div className="hero-content">

                <h1 className="display-2 fw-bold">
                  24/7 Emergency Drain Cleaning
                </h1>

                <p className="lead mt-4">
                  Trusted experts with modern cleaning equipment.
                </p>

                <div className="mt-4">

                  <button className="btn btn-warning btn-lg rounded-pill px-5">
                    Contact Now
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
