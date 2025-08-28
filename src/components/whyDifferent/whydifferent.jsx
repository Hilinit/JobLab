import "./different.css"
export default function WhyDifferent() {
    return (
        <section className="why-different">
            <h2>Why we are different </h2>
            <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website</p>

            <div className="difference">
                <ul>
                    <li><img src="icon1.svg" alt="Icon" /><span>Keep your cool. Get on-demand help to on-demand make the best offer.</span></li>
                    <li><img src="icon2.svg" alt="Icon" /><span>Keep your cool. Get on-demand help to on-demand make the best offer.</span></li>
                    <li><img src="icon3.svg" alt="Icon" /><span>Keep your cool. Get on-demand help on-demand to make the best offer.</span></li>
                </ul>
                <img src="about.png" alt="Why Choose Us" className="about-image" />
            </div>
           
           
        </section>
    );
}
