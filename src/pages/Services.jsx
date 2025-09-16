import React from 'react'
import { Link } from 'react-router-dom'

function Services() {
  return (
    <div>
          <div className="container-fluid bg-primary py-5 mb-5 hero-header">
    <div className="container py-5">
      <div className="row justify-content-center py-5">
        <div className="col-lg-10 pt-lg-5 mt-lg-5 text-center">
          <h1 className="display-3 text-white animated slideInDown">Services</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item">
                <Link to="/">Home</Link>
              </li>
              <li
                className="breadcrumb-item text-white active"
                aria-current="page"
              >
                Services
              </li>
            </ol>
          </nav>
        </div>
      </div>
    </div>
  </div>
      {/* Service Start */}
      <div className="container-xxl py-5">
      <div className="container">
        <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
          <h6 className="section-title bg-white text-center text-primary px-3">
            Services
          </h6>
          <h1 className="mb-5">Explore Our Nepal Services</h1>
        </div>
        <div className="row g-4">
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-globe text-primary mb-4" />
                <h5>Trekking &amp; Hiking</h5>
                <p>Everest Base Camp, Annapurna Base Camp, Poon Hill, and Langtang with certified local guides.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-hotel text-primary mb-4" />
                <h5>Stays &amp; Teahouses</h5>
                <p>Cozy teahouses on trek and boutique hotels in Kathmandu and Pokhara.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-user text-primary mb-4" />
                <h5>Local Guides &amp; Porters</h5>
                <p>Experienced, first-aid-trained guides and reliable porters for safe, smooth journeys.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-cog text-primary mb-4" />
                <h5>Adventure Activities</h5>
                <p>Paragliding, rafting, mountain biking, and zipline thrills across Nepal.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.1s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-landmark text-primary mb-4" />
                <h5>Cultural City Tours</h5>
                <p>UNESCO heritage walks in Kathmandu, Bhaktapur, and Patan with expert storytellers.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.3s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-binoculars text-primary mb-4" />
                <h5>Wildlife Safaris</h5>
                <p>Jeep safaris and canoe rides in Chitwan &amp; Bardia National Parks.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.5s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-praying-hands text-primary mb-4" />
                <h5>Pilgrimage Tours</h5>
                <p>Sacred journeys to Lumbini, Pashupatinath, and revered monasteries.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-3 col-sm-6 wow fadeInUp" data-wow-delay="0.7s">
            <div className="service-item rounded pt-3">
              <div className="p-4">
                <i className="fa fa-3x fa-route text-primary mb-4" />
                <h5>Custom Itineraries</h5>
                <p>Private trips tailored to your pace, interests, and travel style.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    {/* Service End */}
    {/* Testimonial Start */}
    <div className="container-xxl py-5 wow fadeInUp" data-wow-delay="0.1s">
      <div className="container">
        <div className="text-center">
          <h6 className="section-title bg-white text-center text-primary px-3">
            Testimonial
          </h6>
          <h1 className="mb-5">What Travelers Say</h1>
        </div>
        <div className="owl-carousel testimonial-carousel position-relative">
          <div className="testimonial-item bg-white text-center border p-4">
            <img className="bg-white rounded-circle shadow p-1 mx-auto mb-3" src="assets/img/testimonial-1.jpg" alt="Traveler Emily Carter" style={{ width: 80, height: 80 }} />
            <h5 className="mb-0">Emily Carter</h5>
            <p>London, UK</p>
            <p className="mb-0">Nepal Trails organized our EBC trek flawlessly. Great acclimatization plan and a fantastic guide—felt safe and inspired every day.</p>
          </div>
          <div className="testimonial-item bg-white text-center border p-4">
            <img className="bg-white rounded-circle shadow p-1 mx-auto mb-3" src="assets/img/testimonial-2.jpg" alt="Traveler Rohan Mehta" style={{ width: 80, height: 80 }} />
            <h5 className="mb-0">Rohan Mehta</h5>
            <p>Mumbai, India</p>
            <p className="mt-2 mb-0">Loved the Kathmandu heritage tour and food walk. The stories behind each temple brought the city to life.</p>
          </div>
          <div className="testimonial-item bg-white text-center border p-4">
            <img className="bg-white rounded-circle shadow p-1 mx-auto mb-3" src="assets/img/testimonial-3.jpg" alt="Traveler Sofia Alvarez" style={{ width: 80, height: 80 }} />
            <h5 className="mb-0">Sofia Alvarez</h5>
            <p>Barcelona, Spain</p>
            <p className="mt-2 mb-0">Chitwan safari was incredible—we saw rhinos up close! The hotel and transfers were top-notch.</p>
          </div>
          <div className="testimonial-item bg-white text-center border p-4">
            <img className="bg-white rounded-circle shadow p-1 mx-auto mb-3" src="assets/img/testimonial-4.jpg" alt="Traveler Kenji Tanaka" style={{ width: 80, height: 80 }} />
            <h5 className="mb-0">Kenji Tanaka</h5>
            <p>Tokyo, Japan</p>
            <p className="mt-2 mb-0">Smooth planning, friendly staff, and beautiful Pokhara sunsets. We’ll be back for Annapurna Circuit!</p>
          </div>
        </div>
      </div>
    </div>
    {/* Testimonial End */}
    </div>
  )
}

export default Services