import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function useGSAP(animationFn: () => void, dependencies: any[] = []) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      animationFn()
    }, ref)

    return () => ctx.revert()
  }, dependencies)

  return ref
}

export function useSplitText(text: string, trigger: boolean = true) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current || !trigger) return

    const chars = ref.current.querySelectorAll('.char')
    
    gsap.set(chars, { 
      y: '100%',
      opacity: 0
    })

    gsap.to(chars, {
      y: '0%',
      opacity: 1,
      duration: 0.8,
      stagger: 0.03,
      ease: 'power2.out'
    })
  }, [text, trigger])

  return ref
}