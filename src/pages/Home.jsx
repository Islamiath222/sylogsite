import Seo from '../lib/Seo.jsx';
import Hero from '../components/home/Hero.jsx';
import CompanyIntroduction from '../components/home/CompanyIntroduction.jsx';
import Challenge from '../components/home/Challenge.jsx';
import { FlagshipServices, SupportingServices } from '../components/home/ServicesOverview.jsx';
import MarketsOverview from '../components/home/MarketsOverview.jsx';
import LifecycleFramework from '../components/home/LifecycleFramework.jsx';
import WhySylog from '../components/home/WhySylog.jsx';
import CTASection from '../components/common/CTASection.jsx';

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <CompanyIntroduction />
      <Challenge />
      <FlagshipServices />
      <SupportingServices />
      <MarketsOverview />
      <LifecycleFramework />
      <WhySylog />
      <CTASection />
    </>
  );
}
