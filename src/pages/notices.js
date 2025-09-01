import React from "react";
import { graphql, Link } from "gatsby";
import Layout from "../components/Layout";
import { Helmet } from "react-helmet";

export const query = graphql`
  query {
    allMarkdownRemark(sort: { frontmatter: { date: DESC } }) {
      edges {
        node {
          frontmatter {
            id
            title
            date(formatString: "YYYY-MM-DD")
          }
        }
      }
    }
  }
`;

const NoticesPage = ({ data }) => {
  const notices = data.allMarkdownRemark.edges;

  return (
    <Layout>
      <Helmet>
        <title>Notices - Ghonar Chala High School</title>
      </Helmet>
      <section id="notices" className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4 fs-2">School Notices</h2>
          <div className="table-responsive">
            <table className="table table-hover notice-table">
              <thead className="table-primary">
                <tr>
                  <th scope="col">Serial No.</th>
                  <th scope="col">Notice Title</th>
                  <th scope="col">Publish Date</th>
                  <th scope="col">View</th>
                </tr>
              </thead>
              <tbody>
                {notices.map(({ node }, index) => (
                  <tr key={node.frontmatter.id}>
                    <td>{index + 1}</td>
                    <td>{node.frontmatter.title}</td>
                    <td>{node.frontmatter.date}</td>
                    <td>
                      <Link to={`/notice-view/${node.frontmatter.id}`} className="text-decoration-none">
                        <i className="bi bi-eye">
                            <button class="btn btn-success">View</button>
                        </i>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NoticesPage;