import React from 'react'
import { Link } from 'react-router-dom'

function Testimonial() {
  return (
    <div>
      <div className="container-fluid bg-primary py-5 mb-5 hero-header">
        <div className="container py-5">
          <div className="row justify-content-center py-5">
            <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
              <h1 className="display-3 text-white animated slideInDown">
                Testimonial
              </h1>
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb justify-content-center">
                  <li className="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  <li
                    className="breadcrumb-item text-white active"
                    aria-current="page"
                  >
                    Testimonial
                  </li>
                </ol>
              </nav>
            </div>
          </div>
        </div>
      </div>
      {/* Testimonial Start */}
      <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
        <div className="container">
          <div className="text-center">
            <h6 className="section-title bg-white text-center text-primary px-3">
              Testimonial
            </h6>
            <h1 className="mb-5">What Travelers Say</h1>
          </div>

          <div
            id="testimonialCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="testimonial-item bg-white text-center border p-4 rounded">
                      <img
                        className="bg-white rounded-circle shadow p-1 mx-auto mb-3"
                        src="assets/img/testimonial-1.jpg"
                        alt="Traveler Emily Carter"
                        style={{ width: 80, height: 80 }}
                      />
                      <h5 className="mb-0">Emily Carter</h5>
                      <p className="text-muted">London, UK</p>
                      <p className="mb-0">
                        "Nepal Trails organized our EBC trek flawlessly. Great
                        acclimatization plan and a fantastic guide—felt safe and
                        inspired every day."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="testimonial-item bg-white text-center border p-4 rounded">
                      <img
                        className="bg-white rounded-circle shadow p-1 mx-auto mb-3"
                        src="assets/img/testimonial-2.jpg"
                        alt="Traveler Rohan Mehta"
                        style={{ width: 80, height: 80 }}
                      />
                      <h5 className="mb-0">Rohan Mehta</h5>
                      <p className="text-muted">Mumbai, India</p>
                      <p className="mb-0">
                        "Loved the Kathmandu heritage tour and food walk. The
                        stories behind each temple brought the city to life."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="testimonial-item bg-white text-center border p-4 rounded">
                      <img
                        className="bg-white rounded-circle shadow p-1 mx-auto mb-3"
                        src="assets/img/testimonial-3.jpg"
                        alt="Traveler Sofia Alvarez"
                        style={{ width: 80, height: 80 }}
                      />
                      <h5 className="mb-0">Sofia Alvarez</h5>
                      <p className="text-muted">Barcelona, Spain</p>
                      <p className="mb-0">
                        "Chitwan safari was incredible—we saw rhinos up close!
                        The hotel and transfers were top-notch."
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="carousel-item">
                <div className="row justify-content-center">
                  <div className="col-lg-8">
                    <div className="testimonial-item bg-white text-center border p-4 rounded">
                      <img
                        className="bg-white rounded-circle shadow p-1 mx-auto mb-3"
                        src="assets/img/testimonial-4.jpg"
                        alt="Traveler Kenji Tanaka"
                        style={{ width: 80, height: 80 }}
                      />
                      <h5 className="mb-0">Kenji Tanaka</h5>
                      <p className="text-muted">Tokyo, Japan</p>
                      <p className="mb-0">
                        "Smooth planning, friendly staff, and beautiful Pokhara
                        sunsets. We'll be back for Annapurna Circuit!"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#testimonialCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      {/* Testimonial End */}
    </div>
  );
}

export default Testimonial
