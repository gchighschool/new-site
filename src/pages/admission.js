import React from "react";
import { StaticImage } from "gatsby-plugin-image";
import Layout from "../components/Layout";
import { Helmet } from "react-helmet";

const AdmissionPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Admissions - Ghonar Chala High School</title>
      </Helmet>
      <section className="admission-banner">
        <StaticImage src="../images/admission-25.jpg" alt="Admission Banner" className="d-block w-100" />
      </section>
      <section id="admission" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">Admissions</h2>
          <p className="text-muted fs-5">
            Ghonar Chala High School welcomes applications from students seeking quality education in a nurturing environment.
            Our admission process is designed to be transparent and accessible, ensuring equal opportunities for all applicants.
            We offer programs in Science, Business Studies, and Humanities, catering to diverse academic interests.
          </p>
          <h3 className="fw-semibold mt-5 mb-3 fs-4">Admission Process</h3>
          <ul className="text-muted fs-5 list-group list-group-flush">
            <li className="list-group-item">Applications are accepted annually, typically in December, for the upcoming academic year.</li>
            <li className="list-group-item">Prospective students must submit an application form, available at the school office or through our website (when available).</li>
            <li className="list-group-item">Eligibility is based on prior academic performance and an entrance test for certain grades.</li>
            <li className="list-group-item">Selected candidates will be notified, and parents/guardians must complete the enrollment process with required documents.</li>
          </ul>
          <h3 className="fw-semibold mt-5 mb-3 fs-4">How to Apply</h3>
          <p className="text-muted fs-5">
            To apply, visit our school office at Ghonar Chala Bazar, Kachua, Sakhipur, Tangail-1951, or contact us at 01309-114612 for further details.
            Stay updated on admission deadlines through our official Facebook page.
          </p>
          <p className="text-center mt-5">
            <a href="https://facebook.com/ghonarchalahighschoolofficial/" className="btn btn-primary">Visit Our Facebook Page</a>
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default AdmissionPage;