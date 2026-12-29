import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <div>
           {/* Footer Start */}
    <div
      className="container-fluid bg-dark text-light footer pt-5 mt-5 wow fadeIn"
      data-wow-delay="0.1s"
    >
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <h4 className="text-white mb-3">Company</h4>
            <Link className="btn btn-link" to="/about">About Us</Link>
            <Link className="btn btn-link" to="/contact">Contact Us</Link>
            <button className="btn btn-link" type="button">Privacy Policy</button>
            <button className="btn btn-link" type="button">Terms &amp; Conditions</button>
            <button className="btn btn-link" type="button">FAQs &amp; Help</button>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="text-white mb-3">Contact</h4>
            <p className="mb-2">
              <i className="fa fa-map-marker-alt me-3" />
              Thamel, Kathmandu 44600, Nepal
            </p>
            <p className="mb-2">
              <i className="fa fa-phone-alt me-3" />
              +977 980-1234567
            </p>
            <p className="mb-2">
              <i className="fa fa-envelope me-3" />
              hello@nepaltrails.com
            </p>
            <div className="d-flex pt-2">
              <button className="btn btn-outline-light btn-social" type="button" aria-label="Twitter">
                <i className="fab fa-twitter" />
              </button>
              <button className="btn btn-outline-light btn-social" type="button" aria-label="Facebook">
                <i className="fab fa-facebook-f" />
              </button>
              <button className="btn btn-outline-light btn-social" type="button" aria-label="YouTube">
                <i className="fab fa-youtube" />
              </button>
              <button className="btn btn-outline-light btn-social" type="button" aria-label="LinkedIn">
                <i className="fab fa-linkedin-in" />
              </button>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="text-white mb-3">Gallery</h4>
            <div className="row g-2 pt-2">
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-1.jpg"
                  alt=""
                />
              </div>
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-2.jpg"
                  alt=""
                />
              </div>
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-3.jpg"
                  alt=""
                />
              </div>
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-2.jpg"
                  alt=""
                />
              </div>
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-3.jpg"
                  alt=""
                />
              </div>
              <div className="col-4">
                <img
                  className="img-fluid bg-light p-1"
                  src="assets/img/package-1.jpg"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h4 className="text-white mb-3">Newsletter</h4>
            <p>Travel tips, seasonal offers, and trekking updates from Nepal—no spam.</p>
            <div
              className="position-relative mx-auto"
              style={{ maxWidth: 400 }}
            >
              <input
                className="form-control border-primary w-100 py-3 ps-4 pe-5"
                type="text"
                placeholder="Your email"
              />
              <button
                type="button"
                className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
              >
                SignUp
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="copyright">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              ©{" "}
              <span className="border-bottom">Nepal Trails</span>, All Rights Reserved.
              <div className="developer-credit mt-2">
                Developed by{' '}
                <a
                  className="d-inline-flex align-items-center gap-2"
                  href="https://www.atomiktechnologies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={`${process.env.PUBLIC_URL}/assets/img/atomik-technologies.svg`} alt="" width="20" height="20" />
                  Atomik Technologies
                </a>
              </div>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <div className="footer-menu">
                <Link to="/">Home</Link>
                <button className="btn btn-link p-0 ms-3" type="button">Cookies</button>
                <button className="btn btn-link p-0 ms-3" type="button">Help</button>
                <button className="btn btn-link p-0 ms-3" type="button">FAQs</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Footer End */}
    </div>
  )
}
