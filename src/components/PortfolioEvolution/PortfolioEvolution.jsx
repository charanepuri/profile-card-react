import "./PortfolioEvolution.css";

const portfolios = [
  {
    id: 1,
    title: "Basic Portfolio",
    version: "Version 1.0",
    tech: "HTML5 • CSS3 • JavaScript",
    description:
      "My first responsive portfolio website built using core web technologies.",
    live: "https://charanepuri.github.io/PORTFOLIO-USING-HTML-CSS-JS",
  },
  {
    id: 2,
    title: "Django Portfolio",
    version: "Version 2.0",
    tech: "Python • Django",
    description:
      "Dynamic portfolio powered by Django with reusable templates.",
    live: "https://portfolio-site-django.onrender.com",
  },
  {
    id: 3,
    title: "React Portfolio",
    version: "Version 3.0",
    tech: "React • Vite",
    description:
      "Modern SPA portfolio with reusable React components.",
    live: "https://charan-react-portfolio.vercel.app",
  },
  {
    id: 4,
    title: "Flask Portfolio",
    version: "Version 4.0",
    tech: "Python • Flask",
    description:
      "Developer dashboard portfolio using Flask backend.",
    live: "https://flask-developer-dashboard-portfolio.onrender.com",
  },
  {
    id: 5,
    title: "Angular Portfolio",
    version: "Version 5.0",
    tech: "Angular",
    description:
      "Portfolio built with Angular showcasing component-based architecture.",
    live: "https://angular-portfolio-sigma-eight.vercel.app",
  },
];

function PortfolioEvolution() {
  return (
    <section className="portfolio-section">
      <h2>Portfolio Evolution</h2>

      <p>
        My journey of building portfolios using different technologies.
      </p>

      <div className="portfolio-grid">
        {portfolios.map((item) => (
          <article className="portfolio-card" key={item.id}>
            <span className="version">{item.version}</span>

            <h3>{item.title}</h3>

            <p className="tech">{item.tech}</p>

            <p className="description">{item.description}</p>

            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} live demo`}
            >
              Live Demo →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PortfolioEvolution;