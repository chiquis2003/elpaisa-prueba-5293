import { useReveal } from "../hooks/use-reveal";
import { About } from "../components/site/about";
import { Footer } from "../components/site/footer";
import { Hero } from "../components/site/hero";
import { Location } from "../components/site/location";
import { MenuSection } from "../components/site/menu-section";
import { Nav } from "../components/site/nav";
import { QuickInfo } from "../components/site/quick-info";
import { ReviewsSection } from "../components/site/reviews-section";
import { Specialties } from "../components/site/specialties";
import { WhatsappFloat } from "../components/site/whatsapp-float";

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-sand-2">
      <Nav />
      <main>
        <Hero />
        <QuickInfo />
        <About />
        <MenuSection />
        <Specialties />
        <ReviewsSection />
        <Location />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
}

export default Index;
