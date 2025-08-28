import "./Reviews.css";

export default function Reviews() {
    return (
        <section className="reviews">
            <img src="help.jpg" alt="reviews" className="review-img"/>
            <h2>We help companies to find talents</h2>
            <p>We collect reviews from our users so you can get an honest opinion of what an experience with our website are really like!</p>

            <div className="slider">
                <ul className="block">
                    <li>
                        <img src="services-fb.png" alt="service-facebook" className="service-img"/>
                        <p>We collect reviews from our users so you can get an honest opinion of what an experience.</p>
                    </li>

                    <li>
                        <img src="services-g.png" alt="service" className="service-img"/>
                        <p>We collect reviews from our users so you can get an honest opinion of what an experience.</p>
                    </li>

                    <li>
                        <img src="services-sk.png" alt="service-slack" className="service-img"/>
                        <p>We collect reviews from our users so you can get an honest opinion of what an experience.</p>
                    </li>
                 </ul>

            </div>
        </section> 

    );
 
}