import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Layout from "../components/Layout";
import { Helmet } from "react-helmet";

const IndexPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Ghonar Chala High School</title>
      </Helmet>
      <section id="carouselSection" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item">
            <StaticImage src="../images/slider-1.jpg" alt="School Events" className="d-block w-100" />
          </div>
          <div className="carousel-item active">
            <StaticImage src="../images/slider-2.jpg" alt="School Campus" className="d-block w-100" />
          </div>
          <div className="carousel-item">
            <StaticImage src="../images/slider-3.jpg" alt="Students Learning" className="d-block w-100" />
          </div>
          <div className="carousel-item">
            <StaticImage src="../images/slider-4.jpg" alt="School Events" className="d-block w-100" />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselSection" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselSection" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </section>
      <section id="about" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">About Our School</h2>
          <p className="text-muted fs-5">
            Ghonar Chala High School, established on January 10, 1985, is a distinguished non-government secondary school in Sakhipur, Tangail, Bangladesh.
            Located at Ghonar Chala Bazar, Kachua, the school operates under the Dhaka Education Board with an EIIN of 114612. Officially recognized on January 1, 1988,
            it offers education in Science, Business Studies, and Humanities. As part of the Monthly Pay Order (MPO) system, it receives government funding for teacher salaries.
            Situated in a rural plain land area, the school is committed to fostering academic excellence and moral values, supported by dedicated faculty and modern facilities.
          </p>
        </div>
      </section>
      <section id="leadership" className="bg-secondary bg-opacity-10 py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">Our Leadership</h2>
          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <div className="card h-100 text-center shadow-sm leadership-card">
                <div className="card-body">
                  <h3 className="card-title fw-semibold fs-4">Md. Nazrul Islam</h3>
                  <p className="text-muted">Headmaster</p>
                  <p className="card-text">
                    With over 20 years of experience in education, Md. Nazrul Islam leads our school with a vision of academic excellence
                    and holistic development.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100 text-center shadow-sm leadership-card">
                <div className="card-body">
                  <h3 className="card-title fw-semibold fs-4">Alhaj Amzad Hossen Master</h3>
                  <p className="text-muted">President, Managing Committee</p>
                  <p className="card-text">
                    Former Assistant Head Teacher of Ghonar Chala High School and Ex-Chairman of Kalia Union Parishad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">Contact Us</h2>
          <div className="row row-cols-1 row-cols-md-2 g-4">
            <div className="col">
              <div className="card h-100 text-center shadow-sm">
                <div className="card-body">
                  <h3 className="card-title fw-semibold fs-4">Get in Touch</h3>
                  <p className="text-muted fs-5">
                    Address: Ghonar Chala Bazar, Kachua, Sakhipur, Tangail-1951<br />
                    Phone: 01309-114612<br />
                    Facebook: <a href="https://facebook.com/ghonarchalahighschoolofficial/" className="text-primary text-decoration-underline">Ghonar Chala High School Official</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="card h-100 text-center shadow-sm">
                <div className="card-body">
                  <h3 className="card-title fw-semibold fs-4">Our Location</h3>
                  <iframe
                    className="map-iframe"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.3682702282426!2d90.19604380955415!3d24.368489078163012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375611bb216872b7%3A0x4fb1b2e9e3c037ab!2sGhonar%20Chala%20High%20School!5e0!3m2!1sen!2sbd!4v1756655525553!5m2!1sen!2sbd"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default IndexPage;