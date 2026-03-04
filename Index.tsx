import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MembersSection from "@/components/MembersSection";
import AlbumsSection from "@/components/AlbumsSection";
import TourSection from "@/components/TourSection";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const Index = () => (
  <>
    <ScrollProgress />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <MembersSection />
    <AlbumsSection />
    <TourSection />
    <Footer />
  </>
);

export default Index;
