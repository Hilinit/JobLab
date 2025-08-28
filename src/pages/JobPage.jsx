import GeneralHero from "../components/general/generalHero.jsx";
import JobCards from "../components/JobCards/JobCards.jsx";
import Footer from "../components/Footer/Footer.jsx"; 


export default function JobPage() {
  return (
    <div id="Job">
      <GeneralHero title="Job" />
      <JobCards />
      <Footer />
    </div>
  );
}