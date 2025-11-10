import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import AboutSection from "@/components/AboutSection";
import AchievementsSection from "@/components/AchievementsSection";
import NewsSection from "@/components/NewsSection";
import NoticeBoard from "@/components/NoticeBoard";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroCarousel />
      <AboutSection />
      <AchievementsSection />
      <NewsSection />
      <NoticeBoard />
      <Footer />
    </div>
  );
};

export default Index;
