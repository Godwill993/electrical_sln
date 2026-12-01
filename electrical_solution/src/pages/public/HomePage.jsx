import HeroSection from '../../components/home/HeroSection';
import FlyerCarousel from '../../components/home/FlyerCarousel';
import TrustBadges from '../../components/home/TrustBadges';
import ServicesBento from '../../components/home/ServicesBento';
import FeaturedCatalog from '../../components/home/FeaturedCatalog';
import HowItWorks from '../../components/home/HowItWorks';
import WhyChooseUs from '../../components/home/WhyChooseUs';
import RecentProjects from '../../components/home/RecentProjects';
import ReviewsSection from '../../components/home/ReviewsSection';
import FaqSection from '../../components/home/FaqSection';
import QuoteFormSection from '../../components/home/QuoteFormSection';

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <FlyerCarousel />
      <TrustBadges />
      <ServicesBento />
      <FeaturedCatalog />
      <HowItWorks />
      <WhyChooseUs />
      <RecentProjects />
      <ReviewsSection />
      <FaqSection />
      <QuoteFormSection />
    </div>
  );
}
