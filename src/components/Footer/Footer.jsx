import { SlSocialFacebook } from "react-icons/sl";
import { SlSocialInstagram } from "react-icons/sl";
import { TiSocialTwitter } from "react-icons/ti";
import { TiSocialYoutube } from "react-icons/ti";
import "./Footer.css";

export default function footer() {
  return (
     <footer className="footer"> 
            <div className="search-job">
                <h2>Start building your own job board now</h2>
                <button className="search-job-btn">Search Job</button>
            </div>
            <section className="footer-container">
                <div >
                    <img src="logo.png.webp" alt="footer-logo" />
                    <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website.</p>
                </div>
                <div className="quick-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#HOME">Work</a></li>     
                        <li><a href="#HOME">Services</a></li>
                        <li><a href="#HOME">Products</a></li>
                        <li><a href="#HOME">Tips & Tricks</a></li>
                       
                    </ul>
                </div>

               <div className="employers">
                    <h3>For Employers</h3>
                    <ul>
                        <li><a href="#HOME">Air freight</a></li>
                        <li><a href="#HOME">Ocean freight</a></li>
                        <li><a href="#HOME">Large projects</a></li>
                        <li><a href="#HOME">Job Packages</a></li>
                       
                    </ul>
                </div>

                 <div className="candidates">
                    <h3>For Candidates</h3>
                    <ul>
                        <li><a href="#HOME">Browse Jobs</a></li>
                        <li><a href="#HOME">Ocean freight</a></li>
                        <li><a href="#HOME">Candidate Dashboard</a></li>
                        <li><a href="#HOME">Large projects</a></li>
                        <li><a href="#HOME">Job Alerts</a></li>
                       
                    </ul>
                </div>

        </section>
        <section className="text">
          
            <p>Copyright ©2025 All rights reserved | This template is made with 💙 by Colorlib</p>
              <ul className="social-links">
                   <li><a href="#HOME"><SlSocialFacebook /></a></li>
                   <li><a href="#HOME"><SlSocialInstagram /></a></li>
                   <li><a href="#HOME"><TiSocialTwitter /></a></li>
                   <li><a href="#HOME"><TiSocialYoutube /></a></li>

               </ul>
        </section>
    </footer>
  );
}