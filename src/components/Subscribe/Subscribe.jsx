import "./subscribe.css";
import { MdOutlineAlternateEmail } from "react-icons/md";

export default function Subscribe() {
    return (

        <section className="subscribe">
            <h2>Subscribe our newsletter to get updates about latest jobs</h2>
            <p>Go house hunting with confidence thanks to all the information that experts normally keep to themselves. Check the facts and figures whenever you want, from wherever you want. With the data of Walter you’ll make smarter choices when hunting for a home.</p>
            <div className="input-box">
                <span className="email-icon"><MdOutlineAlternateEmail /></span>
                <input type="email" placeholder="Enter your email" />
                <button type="submit">Subscribe</button>
            </div>
            
        </section>

    );
}