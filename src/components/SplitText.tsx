import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

interface SplitTextProps {
  text: string
  className?: string
  delay?: number
  stagger?: number
  trigger?: boolean
}

export default function SplitText({ 
  text, 
  className = '', 
  delay = 0, 
  stagger = 0.03,
  trigger = true 
}: SplitTextProps) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!textRef.current || !trigger) return

    const chars = textRef.current.querySelectorAll('.split-char')
    
    // Initial state
    gsap.set(chars, { 
      y: '100%',
      opacity: 0
    })

    // Animation
    gsap.to(chars, {
      y: '0%',
      opacity: 1,
      duration: 0.8,
      stagger: stagger,
      delay: delay,
      ease: 'power2.out'
    })
  }, [trigger, delay, stagger])

  // Split text into individual characters
  const splitChars = text.split('').map((char, index) => (
    <span key={index} className="split-char inline-block">
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))

  return (
    <div ref={textRef} className={`split-text ${className}`}>
      {splitChars}
    </div>
  )
}