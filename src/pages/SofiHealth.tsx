import { useEffect, useRef, useState, Suspense } from 'react'
import { gsap } from 'gsap'
import Scene3D from '@/components/Scene3D'
import SplitText from '@/components/SplitText'
import MagneticButton from '@/components/MagneticButton'
import ScrollProgress from '@/components/ScrollProgress'
import { useLenis } from '@/hooks/useLenis'
import { Button } from '@/components/ui/button'

// Register ScrollTrigger when available
if (typeof window !== 'undefined') {
  import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
    gsap.registerPlugin(ScrollTrigger)
  })
}

export default function SofiHealth() {
  const [showScene, setShowScene] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  
  // Initialize smooth scrolling
  useLenis()

  useEffect(() => {
    setShowScene(true)

    // Hero animations
    const tl = gsap.timeline()
    
    tl.from('.hero-bg', {
      scale: 1.2,
      duration: 2,
      ease: 'power2.out'
    })
    .from('.hero-content', {
      y: 100,
      opacity: 0,
      duration: 1.5,
      ease: 'power3.out'
    }, '-=1')

    // Simple scroll listener for section tracking
    const handleScroll = () => {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight
      
      if (scrollY > windowHeight * 0.5) {
        setCurrentSection(1)
      }
      if (scrollY > windowHeight * 1.5) {
        setCurrentSection(2)
      }
      if (scrollY < windowHeight * 0.5) {
        setCurrentSection(0)
      }
    }

    window.addEventListener('scroll', handleScroll)
    
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <ScrollProgress />
      
      {/* Navigation */}
      <nav className="fixed top-8 left-8 right-8 z-50">
        <div className="flex justify-between items-center">
          <div className="glass px-6 py-3 rounded-full">
            <SplitText 
              text="shop sofi" 
              className="text-lg font-light tracking-widest"
              delay={0.5}
              trigger={showScene}
            />
          </div>
          
          <div className="glass px-6 py-3 rounded-full">
            <div className="flex space-x-6 text-sm tracking-wider">
              <span className={currentSection === 0 ? 'text-primary' : 'text-muted-foreground'}>
                002
              </span>
              <span className={currentSection === 1 ? 'text-primary' : 'text-muted-foreground'}>
                product
              </span>
              <span className={currentSection === 2 ? 'text-primary' : 'text-muted-foreground'}>
                experience
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center">
        <div className="hero-bg absolute inset-0 bg-gradient-dark" />
        
        <div className="hero-content relative z-10 text-center max-w-6xl mx-auto px-8">
          <div className="parallax-slow">
            <div className="mb-8">
              <SplitText 
                text="s l e e p   s m a r t"
                className="hero-subtitle text-muted-foreground tracking-[0.3em] mb-4"
                delay={1}
                stagger={0.1}
                trigger={showScene}
              />
            </div>
            
            <h1 className="hero-title mb-8">
              <SplitText 
                text="f e e l   b e t t e r"
                className="hero-title bg-gradient-primary bg-clip-text text-transparent"
                delay={1.5}
                stagger={0.05}
                trigger={showScene}
              />
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              we have used plants for thousands of years in our search for better wellness— 
              sofi is charting the future of plant-based remedies
            </p>
            
            <MagneticButton 
              className="interactive-btn glass px-12 py-4 rounded-full text-lg font-light tracking-wider hover:shadow-glow transition-all duration-700"
              strength={0.2}
            >
              shop sofi
            </MagneticButton>
          </div>
        </div>

        {/* 3D Scene */}
        <div className="absolute inset-0 z-0">
          <Suspense fallback={<div className="flex items-center justify-center h-full">Loading...</div>}>
            {showScene && <Scene3D />}
          </Suspense>
        </div>
      </section>

      {/* Product Section */}
      <section ref={productRef} className="relative min-h-screen flex items-center py-32">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-6xl font-light leading-tight">
                <span className="block">sofi measures</span>
                <span className="block">the impact of</span>
                <span className="block text-muted-foreground">plants to improve</span>
                <span className="block">the way we</span>
                <span className="block bg-gradient-primary bg-clip-text text-transparent">feel & sleep</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                the sofi pod is designed to house our natural capsules and to provide 
                a digital bridge with sofi's brain. with each spray, the pod exchanges 
                information with the app, generating a journal of your capsule use, over time.
              </p>
              <p>
                with the help of your input, sofi learns more about how different capsules 
                benefit you, helping to create a personal playlist of your favourite plants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="relative min-h-screen py-32">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "smart dosing",
                description: "precise measurement for optimal effectiveness"
              },
              {
                title: "data tracking", 
                description: "monitor your wellness journey over time"
              },
              {
                title: "personalized",
                description: "tailored recommendations based on your needs"
              }
            ].map((feature, index) => (
              <div key={index} className="glass p-8 rounded-2xl hover:shadow-glow transition-all duration-700">
                <h3 className="text-2xl font-light mb-4 tracking-wide">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 border-t border-border">
        <div className="container mx-auto px-8 text-center">
          <div className="mb-8">
            <SplitText 
              text="naturally"
              className="text-4xl font-light tracking-widest text-muted-foreground"
              delay={0}
              trigger={currentSection >= 2}
            />
          </div>
          <p className="text-sm text-muted-foreground">©2025</p>
        </div>
      </footer>
    </div>
  )
}