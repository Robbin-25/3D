import { useEffect, useRef, useState, Suspense } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import * as THREE from 'three'
import Scene3D from '@/components/Scene3D'
import SplitText from '@/components/SplitText'
import MagneticButton from '@/components/MagneticButton'
import ScrollProgress from '@/components/ScrollProgress'
import { useLenis } from '@/hooks/useLenis'
import { Button } from '@/components/ui/button'

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger)

export default function SofiHealth() {
  const [showScene, setShowScene] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)
  const productRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const scene3DRef = useRef<{ productPod: THREE.Group | null }>(null)
  const verticalTextRef = useRef<HTMLDivElement>(null)
  const textOverlayRef = useRef<HTMLDivElement>(null)
  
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

    // 3D Object ScrollTrigger Rotation with Scrub
    if (scene3DRef.current?.productPod) {
      gsap.to(scene3DRef.current.productPod.rotation, {
        y: Math.PI * 4,
        x: Math.PI * 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5
        }
      })

      gsap.to(scene3DRef.current.productPod.position, {
        y: -2,
        x: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2
        }
      })

      gsap.to(scene3DRef.current.productPod.scale, {
        x: 1.5,
        y: 1.5,
        z: 1.5,
        ease: 'none',
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top bottom',
          end: 'top center',
          scrub: 1
        }
      })
    }

    // ScrollTrigger animations for product section
    gsap.fromTo(productRef.current, 
      {
        y: 100,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Parallax effect for hero content
    gsap.to('.parallax-slow', {
      y: -200,
      ease: 'none',
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    })

    // Product section text animations
    gsap.fromTo('.product-title span', 
      {
        y: 60,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    gsap.fromTo('.product-description p', 
      {
        y: 40,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Vertical Text Scroll Animation
    if (verticalTextRef.current) {
      gsap.to(verticalTextRef.current, {
        y: '-200vh',
        ease: 'none',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5
        }
      })
    }

    // Text Overlay Animations
    gsap.fromTo('.text-overlay-item', 
      {
        x: -100,
        opacity: 0,
        scale: 0.8
      },
      {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 1.2,
        stagger: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: productRef.current,
          start: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Features section animations
    gsap.fromTo('.feature-card', 
      {
        y: 80,
        opacity: 0,
        scale: 0.8
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Spectacular Text Effects
    gsap.fromTo('.spectacular-text', 
      {
        y: 200,
        opacity: 0,
        rotationX: 90
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: featuresRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse'
        }
      }
    )

    // Navigation progress tracking with ScrollTrigger
    ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setCurrentSection(0),
      onEnterBack: () => setCurrentSection(0)
    })

    ScrollTrigger.create({
      trigger: productRef.current,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setCurrentSection(1),
      onEnterBack: () => setCurrentSection(1)
    })

    ScrollTrigger.create({
      trigger: featuresRef.current,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => setCurrentSection(2),
      onEnterBack: () => setCurrentSection(2)
    })
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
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
            {showScene && <Scene3D ref={scene3DRef} />}
          </Suspense>
        </div>

        {/* Vertical Scrolling Text */}
        <div ref={verticalTextRef} className="absolute left-8 top-[50vh] z-20 writing-mode-vertical">
          <div className="space-y-16 text-muted-foreground text-sm tracking-[0.3em] transform rotate-180">
            <span className="block">NATURAL</span>
            <span className="block">WELLNESS</span>
            <span className="block">TECHNOLOGY</span>
            <span className="block">PRECISION</span>
            <span className="block">FUTURE</span>
          </div>
        </div>

        {/* Text Overlays pointing to 3D Object */}
        <div ref={textOverlayRef} className="absolute inset-0 z-20 pointer-events-none">
          <div className="text-overlay-item absolute top-1/3 right-1/4 text-right">
            <div className="flex items-center space-x-4">
              <div className="text-lg font-light tracking-wide">smart dosing technology</div>
              <div className="w-12 h-px bg-primary"></div>
            </div>
          </div>
          
          <div className="text-overlay-item absolute top-2/3 left-1/4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-px bg-accent"></div>
              <div className="text-lg font-light tracking-wide">plant-based capsules</div>
            </div>
          </div>
          
          <div className="text-overlay-item absolute bottom-1/3 right-1/3 text-right">
            <div className="flex items-center space-x-4">
              <div className="text-lg font-light tracking-wide">precision wellness</div>
              <div className="w-12 h-px bg-secondary"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section ref={productRef} className="relative min-h-screen flex items-center py-32">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="product-title text-6xl font-light leading-tight">
                <span className="block">sofi measures</span>
                <span className="block">the impact of</span>
                <span className="block text-muted-foreground">plants to improve</span>
                <span className="block">the way we</span>
                <span className="block bg-gradient-primary bg-clip-text text-transparent">feel & sleep</span>
              </h2>
              
              {/* Spectacular Large Text */}
              <div className="spectacular-text mt-16">
                <h3 className="text-8xl font-extralight text-muted-foreground/30 leading-none">
                  PRECISION
                </h3>
                <h3 className="text-8xl font-extralight bg-gradient-primary bg-clip-text text-transparent leading-none -mt-4">
                  WELLNESS
                </h3>
              </div>
            </div>
            
            <div className="product-description space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                the sofi pod is designed to house our natural capsules and to provide 
                a digital bridge with sofi's brain. with each spray, the pod exchanges 
                information with the app, generating a journal of your capsule use, over time.
              </p>
              <p>
                with the help of your input, sofi learns more about how different capsules 
                benefit you, helping to create a personal playlist of your favourite plants.
              </p>
              
              {/* Additional Spectacular Elements */}
              <div className="mt-12 space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span className="text-sm tracking-widest uppercase">SMART TECHNOLOGY</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                  <span className="text-sm tracking-widest uppercase">NATURAL INGREDIENTS</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
                  <span className="text-sm tracking-widest uppercase">PERSONALIZED WELLNESS</span>
                </div>
              </div>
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
              <div key={index} className="feature-card glass p-8 rounded-2xl hover:shadow-glow transition-all duration-700">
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