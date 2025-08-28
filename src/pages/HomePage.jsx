import Header from "../components/Header/Header.jsx";
import JobCards from "../components/JobCards/JobCards.jsx";
import PricingPlans from "../components/PricingPlan/PricingPlans.jsx";
import WhyDifferent from "../components/whyDifferent/whydifferent.jsx";
import Subscribe from "../components/Subscribe/Subscribe.jsx";
import Footer from "../components/Footer/Footer.jsx"; 


export default function HomePage() {
  return (
    <div id="HOME">
      <Header />
      <JobCards />
      <PricingPlans />
      <WhyDifferent />
      <Subscribe />
      <Footer />
    </div>
  );
}
