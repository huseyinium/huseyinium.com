'use client'

import { useRef, type ComponentPropsWithoutRef, type WheelEvent as ReactWheelEvent } from 'react'

import { cn } from '@/lib/utils'

interface MarqueeProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Optional CSS class name to apply custom styles
   */
  className?: string
  /**
   * Whether to reverse the animation direction
   * @default false
   */
  reverse?: boolean
  /**
   * Whether to pause the animation on hover and let the user scroll horizontally
   * @default false
   */
  pauseOnHover?: boolean
  /**
   * Content to be displayed in the marquee
   */
  children: React.ReactNode
  /**
   * Whether to animate vertically instead of horizontally
   * @default false
   */
  vertical?: boolean
  /**
   * Number of times to repeat the content
   * @default 4
   */
  repeat?: number
}

export function Marquee({
  className,
  reverse = false,
  pauseOnHover = false,
  children,
  vertical = false,
  repeat = 4,
  ...props
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const interactive = pauseOnHover && !vertical

  function handleWheel(event: ReactWheelEvent<HTMLDivElement>) {
    const track = trackRef.current
    if (!track) return
    // Only hijack the scroll when the gesture is predominantly horizontal
    // (trackpad shift-scroll / horizontal swipe); let vertical page scroll pass through.
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
    event.preventDefault()
    track.scrollLeft += event.deltaX
  }

  return (
    <div
      {...props}
      ref={trackRef}
      onWheel={interactive ? handleWheel : undefined}
      className={cn(
        'group flex gap-(--gap) p-2 [--duration:40s] [--gap:1rem]',
        '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        {
          'flex-row': !vertical,
          'flex-col': vertical,
          'overflow-x-hidden': !interactive,
          'overflow-x-auto': interactive,
          'overscroll-x-contain': interactive,
        },
        className
      )}
    >
      {Array(repeat)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            aria-hidden={i > 0}
            className={cn('flex shrink-0 justify-around gap-(--gap)', {
              'animate-marquee flex-row': !vertical,
              'animate-marquee-vertical flex-col': vertical,
              'group-hover:[animation-play-state:paused]': pauseOnHover,
              '[animation-direction:reverse]': reverse,
            })}
          >
            {children}
          </div>
        ))}
    </div>
  )
}
