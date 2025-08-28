import { useState } from "react";
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import "./Header.css";
import { FaPen, FaFlagUsa } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";


export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header">

      <div className="search-box">
        <div className="search">
          <FaPen className="icon" />
          <input type="text" placeholder="Job Title or keyword" />
        </div>

        <div className="location"><FaFlagUsa className="flag" />
            <span>Location BD</span>
        </div>

        <button className="search-btn">Search Job</button>
      </div>

      <h2>Searching for a job? Find the<span style={{ color: "#0d6efd" }}> best startup</span> job that fit you</h2>

      <img className="header-img" src="h1_hero.jpg.webp" alt="header" />
      <img className="header-man" src="hero-man.png.webp" alt="header-man" />

      <button className="hidden-menu" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <CiMenuBurger size={28} />: <CiMenuBurger size={28} />}
      </button>

    
      <div className="nav-logo">
        <img src="logo.png.webp" alt="JobLab Logo" className="logo" />
        <a href="#HOME" className="join-btn">Join Now <BsArrowRight className="arrow-icon" /></a>
      </div>

    
      <nav className={`header-navbar ${isOpen ? "open" : ""}`}>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/job">Job</Link></li>
          <li><Link>Blog</Link></li>
          <li><Link>Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

