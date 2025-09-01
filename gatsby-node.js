const path = require(`path`);

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;

  const result = await graphql(`
    query {
      allMarkdownRemark {
        edges {
          node {
            frontmatter {
              id
            }
          }
        }
      }
    }
  `);

  result.data.allMarkdownRemark.edges.forEach(({ node }) => {
    createPage({
      path: `/notice-view/${node.frontmatter.id}`,
      component: path.resolve(`src/templates/notice-view.js`),
      context: {
        id: node.frontmatter.id,
      },
    });
  });
};