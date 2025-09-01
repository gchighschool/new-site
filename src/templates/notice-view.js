import React from "react";
import { graphql, Link } from "gatsby";
import Layout from "../components/Layout";
import { Helmet } from "react-helmet";

export const query = graphql`
  query($id: String!) {
    markdownRemark(frontmatter: { id: { eq: $id } }) {
      frontmatter {
        title
        date(formatString: "YYYY-MM-DD")
      }
      html
    }
  }
`;

const NoticeView = ({ data }) => {
  const { markdownRemark } = data;
  const { frontmatter, html } = markdownRemark;

  return (
    <Layout>
      <Helmet>
        <title>Notice Details - Ghonar Chala High School</title>
      </Helmet>
      <section id="notice-view" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">Notice Details</h2>
          <div className="notice-content">
            <h3 className="fw-semibold fs-4">{frontmatter.title}</h3>
            <p className="text-muted mb-4">Published: {frontmatter.date}</p>
            <div dangerouslySetInnerHTML={{ __html: html }} />
          </div>
          <div className="text-center mt-4">
            <Link to="/notices" className="btn btn-primary">Back to Notices</Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NoticeView;