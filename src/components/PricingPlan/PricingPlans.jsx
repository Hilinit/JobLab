import "./PricingPlan.css";


export default function PricingPlans() {
    return (
        <section className="pricing-panel">
            <div>
                <h2>Choose a plan that right for your business</h2>
                <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website are really like!</p>
            </div>
            <div className="pricing-cards">
                <div className="card">
                    <h3>Starter Plan</h3>
                    <p style={{ color: "#09cf1dff" }}>Free</p>
                    <p>Per month</p>
                    <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website.</p>
                    <a href="#About" className="start-now">Start Now</a>
                </div>

                <div className="card">
                    <h3>Business Plan</h3>
                    <p style={{ color: "#ffb300ff" }}>$39.00</p>
                    <p>Per month</p>
                    <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website.</p>
                    <a href="#About" className="start-now">Start Now</a>
                </div>

                <div className="card">
                    <h3>Premium Plan</h3>
                    <p style={{ color: "#0011ffff" }}>$59.00</p>
                    <p>Per month</p>
                    <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website.</p>
                    <a href="#About" className="start-now">Start Now</a>
                </div>
            </div>
        </section>

    );
}