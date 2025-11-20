import { CalendarCheck } from 'lucide-react'
import React from 'react'
import video from '../assets/video.MOV' 

export default function Hero() {
  return (
    <section id='home' className='relative h-screen bg-sky-50 flex items-center justify-center'>
      
      <video
        src={video}
        autoPlay
        loop
        muted
        className='absolute top-0 left-0 w-full h-full object-cover'
      />

      <div className='absolute top-0 left-0 w-full h-full bg-black/40'></div>

      <div className='relative z-10 max-w-3xl text-center lg:text-left px-6 space-y-6'>
      <h1 className="text-xl sm:text-4xl lg:text-5xl font-bold leading-tight bg-linear-to-r from-cyan-400 via-sky-500 to-indigo-600 text-transparent bg-clip-text drop-shadow-lg">Caring for Your Eyes <br /> Protecting Your Sight
        </h1>

        <p className="text-gray-100 text-base sm:text-lg lg:text-xl leading-relaxed sm:leading-loose">
          See the world more clearly with our state-of-the-art eye care services. Whether it's preventive care, vision correction, or specialized treatment, we combine expertise, technology, and compassion to protect your eyesight for life.
        </p>

        <a href="#" className='inline-flex items-center bg-sky-600 text-white px-6 py-3 rounded-xl hover:bg-sky-700 text-base font-medium transform hover:-translate-y-1 transition-all duration-200'>
          <CalendarCheck className='w-5 h-5 mr-2'/> Book Appointment 
        </a>
      </div>
    </section>
  )
}
