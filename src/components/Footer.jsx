import { Hospital } from 'lucide-react'
import React from 'react'

function Footer() {
  return (
    <footer className=" text-[#3C467B] py-12" style={{backgroundImage: 'linear-gradient(-225deg, #FFFEFF 0%, #D7FFFE 100%)'}}>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
        <Hospital className='w-8 h-8 text-[#4E61D3]'/>
          <h2 className="text-2xl font-bold mb-3 text-[#FF7A30]">
          Elite Vision Institute
          </h2>
          <p className="text-[#124170] leading-relaxed">
            Providing expert eye care, advanced treatments, and personalized
            service to help you see a brighter tomorrow.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-[#124170] cursor-pointer">
            <li><a href="#" className="hover:text-[#00A19D] transition">Home</a></li>
            <li><a href="#about" className="hover:text-[#00A19D] transition">About Us</a></li>
            <li><a href="#services" className="hover:text-[#00A19D] transition">Services</a></li>
            <li><a href="#specialist" className="hover:text-[#00A19D] transition">Specialist</a></li>
            <li><a href="#tips" className="hover:text-[#00A19D] transition">Tips</a></li>
            <li><a href="#testimonials" className="hover:text-[#00A19D] transition">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-[#00A19D] transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-[#124170]">
            <li>📍 123 Vision Street, City</li>
            <li>📞 +1 234 567 890</li>
            <li>📧 contact@EVInstitute.com</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-[#124170] mb-3">
            Stay updated with our latest treatments & offers.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 w-full rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-[#00A19D] px-4 py-2 rounded-r-md hover:bg-[#008B88] text-white transition cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 mt-10 border-t border-gray-700 pt-6">
        © {new Date().getFullYear()} Elite Vision Institute. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer