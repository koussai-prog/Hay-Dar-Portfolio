import { Helmet } from "react-helmet-async";

function SEO() {
  return (
    <Helmet>
      <title>Hay Dar | Frontend Developer</title>

      <meta
        name="description"
        content="Frontend Developer specializing in modern React applications, responsive interfaces, and premium user experiences."
      />

      <meta
        name="keywords"
        content="Frontend Developer, React Developer, Vite, JavaScript, Portfolio, Web Developer, UI Developer"
      />

      <meta
        name="author"
        content="Hay Dar"
      />

      <meta
        name="robots"
        content="index, follow"
      />

      <meta
        property="og:title"
        content="Hay Dar | Frontend Developer"
      />

      <meta
        property="og:description"
        content="Explore my portfolio featuring modern React applications, dashboards, landing pages, and responsive web experiences."
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:image"
        content="/preview.png"
      />

      <meta
        property="og:url"
        content="https://your-domain.vercel.app"
      />

      <meta
        name="twitter:card"
        content="summary_large_image"
      />

      <meta
        name="twitter:title"
        content="Hay Dar | Frontend Developer"
      />

      <meta
        name="twitter:description"
        content="Frontend Developer building modern and responsive web applications."
      />

      <meta
        name="twitter:image"
        content="/preview.png"
      />
    </Helmet>
  );
}

export default SEO;