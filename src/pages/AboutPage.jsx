import GeneralHero from "../components/general/generalHero.jsx";
import PricingPlans from "../components/PricingPlan/PricingPlans.jsx";
import WhyDifferent from "../components/whyDifferent/whydifferent.jsx";
import Subscribe from "../components/Subscribe/Subscribe.jsx";
import Footer from "../components/Footer/Footer.jsx"; 


export default function AboutPage() {
  return (
    <div id="About">
      <GeneralHero title="About Us" />
      <PricingPlans />
      <WhyDifferent />
      <Subscribe />
      <Footer />
    </div>
  );
}