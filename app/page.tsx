import Hero from '@/components/home/Hero';
import OurStory from '@/components/home/OurStory';
import Regions from '@/components/home/Regions';
import Journey from '@/components/home/Journey';
import Heritage from '@/components/home/Heritage';
import WhyChoose from '@/components/home/WhyChoose';
import CutPolish from '@/components/home/CutPolish';
import Process from '@/components/home/Process';
import Gallery from '@/components/home/Gallery';
import ContactSection from '@/components/ContactSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <OurStory />
      <Regions />
      <Journey />
      <Heritage />
      <WhyChoose />
      <CutPolish />
      <Process />
      <Gallery />
      <ContactSection />
    </>
  );
}
