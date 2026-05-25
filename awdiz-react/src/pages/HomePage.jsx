import { useState } from 'react';
import HeroSection from '../components/HeroSection';
import GuaranteeSection from '../components/GuaranteeSection';
import VideoModal from '../components/VideoModal';
import AwardsSection from '../components/AwardsSection';
import VideoTestimonials from '../components/VideoTestimonials';
import JobGuaranteeCourses from '../components/JobGuaranteeCourses';
import OurCourses from '../components/OurCourses';
import TrainingProcess from '../components/TrainingProcess';
import WhyAwdiz from '../components/WhyAwdiz';
import PlacementPartners from '../components/PlacementPartners';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <HeroSection />
      <GuaranteeSection onPlay={() => setModalOpen(true)} />
      <VideoModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <AwardsSection />
      <VideoTestimonials />
      <JobGuaranteeCourses />
      <OurCourses />
      <TrainingProcess />
      <WhyAwdiz />
      <PlacementPartners />
    </>
  );
}
