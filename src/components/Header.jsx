import { CircleChevronDown, Hospital, PhoneCall, X } from 'lucide-react';
import React, { useState } from 'react'


function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState();


    const navList = [
        {href: '#home', label: 'Home',},
        {href: '#about', label: 'About Us'},
        {href: '#services', label: 'Services'},
        {href: '#specialist', label: 'SpeciaList'},
        {href: '#tips', label: 'Tips'},
        {href: '#testimonials', label: 'Testimonials'}
    ]

  return (
    <header className=' shadow-md backdrop-blur-md bg-white/40 sticky top-0 z-50'>
        <div className='container mx-auto flex items-center justify-between py-4 px-4 lg:px-8'>
            <div className='flex items-center space-x-2'>
                <Hospital className='w-8 h-8 text-[#4E61D3]'/>
                <span className='text-xl font-bold text-[#FF7A30]'>Elite Vision Institute</span>
            </div>
            <nav className='hidden md:flex space-x-6 text-gray-700 font-medium'> 
                {navList.map((link) => (
                    <a
                        href={link.href}
                        key={link.href}
                        className="
                        text-[#0B1D51] hover:text-sky-600 transition
                        relative inline-block
                        after:content-[''] after:absolute after:left-0 after:-bottom-0.5
                        after:h-0.5 after:w-full after:bg-sky-600
                        after:scale-x-0 after:origin-left
                        after:transition-transform after:duration-300
                        hover:after:scale-x-100"> {link.label}
                    </a>
                  
                ))}
            </nav>
            <div className='hidden md:flex items-center space-x-2 cursor-pointer'>
                <PhoneCall className='text-[#4E61D3]' />
                <a href="#" className='text-[#0B1D51] hover:text-white transition px-4 py-2 rounded-xl hover:bg-sky-700 text-xl '>Book Appointment Today</a>
            </div>
            <div className='md:hidden'>
                <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X className='text-red-600 cursor-pointer'/> : <CircleChevronDown className='text-[#1A2A80] cursor-pointer'/>}
                </button>
            </div>
        </div>
        {
            isMenuOpen && (
                <div className='md:hidden bg-[#E3F2FD] text-center text-[#455A64] border-gray-100 shadow-md px-4 py-4 space-y-3 font-medium'>
                    {navList.map((link) => (
                        <a href={link.href} key={link.href} className='block hover:text-black transition'
                        onClick={() => setIsMenuOpen(false)}> {link.label} </a>
                    ))}
                </div>
            )
        }
    </header>
  )
}

export default Header