import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import "./general.css";
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";

export default function General({ title }) {
  const [isOpen, setIsOpen] = useState(false);

  return ( 
    <header className="general-header">

      <h3>{title}</h3>
      <img className="g-header-img" src="h1_hero.jpg.webp" alt="header" />

      <button className="hidden-menu" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <CiMenuBurger size={28} />: <CiMenuBurger size={28} />}
      </button>

      <div className="nav-logo">
        <img src="logo.png.webp" alt="JobLab Logo" className="logo" />
        <a href="#HOME" className="join-btn">Join Now <BsArrowRight className="arrow-icon" /></a>
      </div>

    
      <nav className={`g-header-navbar ${isOpen ? "open" : ""}`}>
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
