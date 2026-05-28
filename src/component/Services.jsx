export default function Services() {
  return (
    <section id="services" className="py-5">

      <div className="container">

        <div className="text-center mb-5">

          <h2 className="fw-bold display-5">
            Our Services
          </h2>

        </div>

        <div className="row g-4">

          {[1,2,3].map((item)=>(
            <div className="col-md-4" key={item}>

              <div className="service-card">

                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200"
                  className="service-img"
                />

                <div className="p-4">

                  <h4>Drain Cleaning</h4>

                  <p>
                    Professional sewage maintenance solutions.
                  </p>

                  <button className="btn btn-warning">
                    Learn More
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

