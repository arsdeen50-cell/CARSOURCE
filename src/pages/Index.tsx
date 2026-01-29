import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { MovingcarModel } from "@/components/home/MovingcarModel"; // Moved Up
import { CarInfo } from "@/components/home/CarInfo";    // Moved Up
import { FeaturedCars } from "@/components/home/FeaturedCars";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { Testimonials } from "@/components/home/Testimonials";
import { ShowroomsPreview } from "@/components/home/ShowroomsPreview";
import { CTABanner } from "@/components/home/CTABanner";
import { About } from "@/components/home/About";

const Index = () => {
  return (
    <Layout>
      {/* 1. The Opening Impact */}
      <HeroSection />
      
      {/* 2. The Interactive Experience (Show this early!) */}
    
      

      {/* 3. The Sales/Trust Content */}
      <FeaturedCars />
        <About />
      <WhyChooseUs />
      
      {/* 4. Social Proof & Action */}
      <Testimonials />
      <ShowroomsPreview />
       <MovingcarModel />
         {/* <CarInfo />  */}
      <CTABanner />
    </Layout>
  );
};

export default Index;