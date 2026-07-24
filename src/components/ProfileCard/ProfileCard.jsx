import "./ProfileCard.css";
import profile from "../../assets/images/profile.jpg";

import {
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

function ProfileCard() {
  return (
    <div className="profile-card">
      <div className="card-header">
        <img
          src={profile}
          alt="Charan Teja"
          className="profile-image"
        />
      </div>

      <div className="card-body">
        <h2>Charan Teja</h2>

        <div className="profile-info">
          <p className="designation">
            💻 Aspiring Full Stack Developer
          </p>

          <div className="skills">
            <span>Python</span>
            <span>Django</span>
            <span>Flask</span>
            <span>React</span>
            <span>JavaScript</span>
            <span>Git & GitHub</span>
            {/* <span>GitHub</span> */}
            <span>Render & Vercel </span>
          </div>

          <p className="tagline">
            🚀 Building real-world projects & growing every day
          </p>
        </div>

        <div className="stats">
          <div className="stat">
            <h3>25+</h3>
            <span>Projects</span>
          </div>

          {/* <div className="stat">
            <h3>1.2K</h3>
            <span>Followers</span>
          </div>

          <div className="stat">
            <h3>520</h3>
            <span>Following</span>
          </div> */}
        </div>

        <div className="portfolio-links">
          <h4>Portfolio Versions</h4>

          <div className="portfolio-buttons">
            <a
              href="https://charanepuri.github.io/PORTFOLIO-USING-HTML-CSS-JS"
              target="_blank"
              rel="noopener noreferrer"
            >
              🌐 Basic
            </a>

            <a
              href="https://portfolio-site-django.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              🐍 Django
            </a>

            <a
              href="https://charan-react-portfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              ⚛️ React
            </a>

            <a
              href="https://flask-developer-dashboard-portfolio.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              🧪 Flask
            </a>

            <a
              href="https://angular-portfolio-sigma-eight.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              🅰️ Angular
            </a>
          </div>
        </div>

        <div className="social-icons">
          <a
            href="https://www.linkedin.com/in/charan-teja-972aa9231"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a
            href="https://github.com/charanepuri"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="mailto:charanepuri26@gmail.com"
            aria-label="Email"
          >
            <FaEnvelope />
          </a>
        </div>

        <div className="action-buttons">
          <a
            href="mailto:charanepuri26@gmail.com"
            className="primary-btn"
          >
            📧 Contact
          </a>

          <a
            href="/CHARAN TEJA EPURI.pdf"
            className="secondary-btn"   
            rel="noopener noreferrer"
            // download 
            target="_blank"
          >
            📄 Resume
          </a>

          <a
            href="https://charan-react-portfolio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            👨‍💻 Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProfileCard;