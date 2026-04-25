// import AboutSection from "@/components/sections/AboutSection"
import BlogSection from "@/components/sections/BlogSection"
// import ContactSection from "@/components/sections/ContactSection"
import HeroSection from "@/components/sections/HeroSection"
import MouseSection from "@/components/sections/MouseSection"
import Offerings from "@/components/sections/Offering"
import ProjectSection from "@/components/sections/ProjectSection"
import WhyUsSection from "@/components/sections/WhyUsSection"

export default function Home() {
  return (
    <main id="main">
      <MouseSection />
      <HeroSection />
      <Offerings />
      <WhyUsSection />
      <ProjectSection />
      <BlogSection />
      {/* <ContactSection /> */}
    </main>
  )
}
