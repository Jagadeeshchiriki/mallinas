import Hero from './home/Hero';
// import HomeHero from './components/Home/HomeHero/HomeHero';
// import HomeHero2 from './components/Home/HomeHero2/HomeHero2';
import CollectionSection from './components/Home/CollectionSection/CollectionSection';
import JourneySection from './components/Home/JourneySection/JourneySection';
import FarmEscapeSection from './components/Home/FarmEscapeSection/FarmEscapeSection';
import OriginValuesSection from './components/Home/OriginValuesSection/OriginValuesSection';
import WhyMallinasSection from './components/Home/WhyMallinasSection/WhyMallinasSection';
import ExperienceSection from './components/Home/ExperienceSection/ExperienceSection';
import FarmingSection from './components/Home/FarmingSection/FarmingSection';
import MakingSection from './components/Home/MakingSection/MakingSection';
import VisualDiarySection from './components/Home/VisualDiarySection/VisualDiarySection';
import TryMoreTaste from './components/Home/TryMoreTaste/TryMoreTaste';
import NewsletterSection from './components/Home/NewsletterSection/NewsletterSection';

export const metadata = {
  title: "Mallina's Chocolates | Rooted in Nature, Grown with Care",
  description:
    "Experience Mallina's finest farm-to-bar artisan chocolate, single-origin cacao collections, estate stays, and visual diary from the hills of East Godavari.",
};

export default function HomePage() {
  return (
    <div className="home-page-container">
      {/* 1. Video Hero: Rooted in Nature, Grown with Care (from home folder) */}
      <Hero />
      {/* <HomeHero2 /> */}

      {/* 2. Collection: FARM TO BAR COLLECTION (6 Categories) */}
      <CollectionSection />

      {/* 3. Story: THE MALLINAS JOURNEY */}
      {/* <JourneySection /> */}

      {/* 4. Sanctuary: A FARM ESCAPE ("THE STAY" Interactive Slices) */}
      <FarmEscapeSection />

      {/* 5. Product values: expanding collection banner and origin seals */}
      <OriginValuesSection />

      {/* 6. Brand story: why Mallinas chocolate */}
      <WhyMallinasSection />

      {/* 7. Experiences: scroll-led moments and gifting cards */}
      {/* <ExperienceSection /> */}

      {/* 6. Farming: Fullscreen scroll-expand video with chocomaking.mp4 */}
      {/* <FarmingSection /> */}

      {/* 7. Making: scroll-led cacao-to-chocolate image story */}
      <MakingSection />

      {/* 8. Gallery: THE VISUAL DIARY (Moments from the soil, craft, and stay) */}
      {/* <VisualDiarySection /> */}

      {/* 9. Products: TRY MORE TASTE (10 Chocolates with Drag & Arrow navigation) */}
      <TryMoreTaste />

      {/* 10. Newsletter: STAY IN THE LOOP */}
      {/* <NewsletterSection /> */}
    </div>
  );
}
