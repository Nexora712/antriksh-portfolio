import { Suspense } from 'react'
import Navigation from '@/components/layout/Navigation'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/layout/Footer'
import BackgroundElements from '@/components/ui/BackgroundElements'
import ScrollProgress from '@/components/ui/ScrollProgress'

// Loading components for better UX
const SectionSkeleton = () => (
  <div className="animate-pulse">
    <div className="h-96 bg-surface rounded-2xl mb-20"></div>
  </div>
)

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Background decorative elements */}
      <BackgroundElements />
      
      {/* Scroll progress indicator */}
      <ScrollProgress />
      
      {/* Fixed navigation */}
      <Navigation />
      
      {/* Main content */}
      <main id="main-content" className="relative z-10">
        {/* Hero Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="home" className="min-h-screen relative">
            <Hero />
          </section>
        </Suspense>
        
        {/* About Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="about" className="py-20 lg:py-32">
            <div className="container mx-auto px-6 lg:px-8">
              <About />
            </div>
          </section>
        </Suspense>
        
        {/* Skills Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="skills" className="py-20 lg:py-32 bg-surface/30">
            <div className="container mx-auto px-6 lg:px-8">
              <Skills />
            </div>
          </section>
        </Suspense>
        
        {/* Projects Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="projects" className="py-20 lg:py-32">
            <div className="container mx-auto px-6 lg:px-8">
              <Projects />
            </div>
          </section>
        </Suspense>
        
        {/* Experience Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="experience" className="py-20 lg:py-32 bg-surface/30">
            <div className="container mx-auto px-6 lg:px-8">
              <Experience />
            </div>
          </section>
        </Suspense>
        
        {/* Contact Section */}
        <Suspense fallback={<SectionSkeleton />}>
          <section id="contact" className="py-20 lg:py-32">
            <div className="container mx-auto px-6 lg:px-8">
              <Contact />
            </div>
          </section>
        </Suspense>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}
