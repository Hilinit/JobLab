import { IoLocationOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import React from "react";
import "./JobCards.css";

export default function JobCards() {
    return (
        <section className="job-section" id="Job">
            <div className="container">
                <h2>Discover jobs for you</h2>
                <p>Browse 200+ top jobs in your local city.</p>

                <nav className="job-navbar">
                    <ul>
                        <li><a href="#JobCards">All Categories</a></li>
                        <li><a href="#JobCards">Creative & Art</a></li>
                        <li><a href="#JobCards">Design</a></li>
                        <li><a href="#JobCards">Programming & IT</a></li>
                        <li><a href="#JobCards">Corporate</a></li>
                        <li><a href="#JobCards">Finance & Accounting</a></li>
                        <li><a href="#JobCards">Medical</a></li>
                        <li><a href="#JobCards">Marketing</a></li>
                    
                    </ul>
                </nav>

                <div className="job-cards">
                    <div className="job-card">
                        <span className="job-category block1">Creative & Art</span>
                        <a href="JobPage" className="job-title">
                            User Experience Designer - Employee Solutions
                        </a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo1.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>

                    <div className="job-card">
                        <span className="job-category block2">Finance & Accounting</span>
                        <a href="JobPage" className="job-title">
                            Foreign Language Research Analyst (Chinese)
                        </a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo2.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>

                    <div className="job-card">
                        <span className="job-category block3">Medical</span>
                        <a href="JobPage" className="job-title">
                            Medical Assistant, East Valley Primary Care
                        </a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo3.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>

                    <div className="job-card">
                        <span className="job-category block4">Corporate</span>
                        <a href="JobPage" className="job-title">
                            Foreign Language Research Analyst (Chinese)
                        </a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo4.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>

                    <div className="job-card">
                        <span className="job-category block5">Marketing</span>
                        <a href="JobPage" className="job-title">
                            User Experience Designer - Employee Solutions
                        </a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo5.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>

                    <div className="job-card">
                        <span className="job-category block6">Programming & IT</span>
                        <a href="JobPage" className="job-title">Medical Assistant, East Valley Primary Care</a>
                        <div className="job-meta">
                            <span><IoLocationOutline /> New York, USA</span>
                            <span><IoLocationOutline /> Full Time</span>
                        </div>
                        <div className="job-company">
                            <img src="company-logo1.svg" alt="Company Logo" className="job-logo" />
                            Globe Solution Ltd.
                        </div>
                    </div>
                </div>

                <a href="#Job" className="find-btn">Find More <BsArrowRight className="arrow-icon" /></a>
            </div>
        </section>
    );
}
