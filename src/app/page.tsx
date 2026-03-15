import Hero from '../components/Hero';
import AboutTimeline from '../components/AboutTimeline';
import AchievementsCounters from '../components/AchievementsCounters';
import MissionProgress from '../components/MissionProgress';
import Impact from '../components/Impact';
import DonationSection from '../components/DonationSection';
import InstagramIntegration from '../components/InstagramIntegration';

export default function Home() {
  return (
    <>
      <Hero />
      <AboutTimeline />
      <AchievementsCounters />
      <MissionProgress />
      <InstagramIntegration />
      <Impact />
      <DonationSection />
    </>
  );
}
