import React from 'react'

function About() {
  return (
    <section id='about' className='py-20 bg-linear-to-br from-purple-200 via-sky-100 to-blue-100'>
        <div className='container mx-auto px-4 flex flex-col-reverse lg:flex-row items-center gap-12'>
            <div className='w-full lg:w-1/2 flex justify-center'>
                <img src="https://img.freepik.com/premium-photo/doctors-hands-lovingly-treating-his-patients_1120604-3714.jpg" alt="clinic"
                className='w-80 h-80 lg:w-[420px] lg:h-[420px] object-cover rounded-full shadow-md' />
            </div>
            <div className='w-full lg:w-1/2 space-y-6 text-center lg:text-left'>
                <div className='flex items-center justify-center lg:justify-start space-x-2'>
                    <img src="https://img.icons8.com/?size=100&id=EhRAO2EM1yy7&format=png&color=000000" alt="doctor" 
                    className='w-7 h-7 ' />
                    <h2 className='text-3xl font-bold text-[#16325B]'>
                        About Us
                    </h2>
                </div>
                <p className='text-[#0A1D56] text-lg leading-relaxed '>
                    At <strong>Elite Vision Institute</strong>, we provide expert eye care with a focus on health, comfort, and clear vision.
                    Our experienced team combines advanced technology with personalized attention for every patient.
                    From routine eye exams to specialized treatments, we ensure your eyes stay healthy and your vision sharp.
                </p>
                <p className='text-[#0A1D56] text-lg leading-relaxed'>
                We prioritize education, trust, and a welcoming environment for all. <br />
                Your vision is our mission, and we are committed to helping you see life clearly.
                </p>
            </div>
        </div>
    </section>
  )
}

export default About