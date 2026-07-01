import { Link } from "react-router-dom";
import { FiFeather, FiGithub, FiTwitter, FiMail } from "react-icons/fi";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <FiFeather /> <span>Inkline</span>
          </div>
          <p>A calm place to write, organize, and publish your ideas.</p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Explore</h4>
            <Link to="/blogs">All Blogs</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/add-blog">Write a Post</Link>
          </div>
          <div>
            <h4>Connect</h4>
            <div className="footer-social">
              <a href="#" aria-label="Github"><FiGithub /></a>
              <a href="#" aria-label="Twitter"><FiTwitter /></a>
              <a href="#" aria-label="Email"><FiMail /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          © {new Date().getFullYear()} Inkline. Built with React, Redux Toolkit &amp; JSON Server.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
