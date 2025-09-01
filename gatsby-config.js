module.exports = {
  siteMetadata: {
    title: "Ghonar Chala High School",
    description: "Official website of Ghonar Chala High School, Sakhipur, Tangail, Bangladesh.",
    siteUrl: "https://username.github.io/your-repo",
  },
  plugins: [
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `notices`,
        path: `${__dirname}/src/data/notices`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 800,
              linkImagesToOriginal: false,
              quality: 90,
            },
          },
        ],
      },
    },
    `gatsby-plugin-sass`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: "Ghonar Chala High School",
        short_name: "GCHS",
        start_url: "/",
        background_color: "#f8f9fa",
        theme_color: "#007bff",
        display: "standalone",
        icon: `src/images/favicon.png`,
      },
    },
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
  ],
};