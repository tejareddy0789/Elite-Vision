import { CircleCheck, Eye, PlusCircle, ShieldCheck } from 'lucide-react'
import React from 'react'
import { motion } from "framer-motion"


function Services() {

    const services = [
        {
            icon: <Eye className='w-10 h-10 text-sky-500'/>,
            title: "Comprehensive Eye Exams.",
            desc : 'Thorough eye evaluations to assess vision, detect eye conditions and ensure overall eye health.'
        },
        {
            icon: <CircleCheck className='w-10 h-10 text-sky-500'/>,
            title: "Contact Lens Fitting.",
            desc : 'Personalized fitting to ensure comfortable, safe, and clear vision with contact lenses.'
        },
        {
            icon: <ShieldCheck className='w-10 h-10 text-sky-500'/>,
            title: "Protective Eye Wear Consultation.",
            desc : 'Expert guidance to select the right protective eye wear for safety, comfort, and vision protection.'
        },
        { 
            icon: <PlusCircle className='w-10 h-10 text-sky-500'/>,
            title: "Eye Infection Treatment.",
            desc : 'Effective diagnosis and treatment of eye infections to relieve symptoms and protect vision.'
        },
    ]

  return (
    <section id='services' className="scroll-mt-20 py-24 bg-linear-to-br from-purple-200 via-sky-100 to-blue-100">
        <div className='container mx-auto px-4'>
            <div className='text-center mb-16'>
                <h2 className='text-4xl font-bold text-[#000B58] mb-4'>Expert Eye Care Solutions</h2>
                <p className='text-gray-600 text-xl max-w-2xl mx-auto'>Expert eye care tailored to keep your vision clear and your eyes healthy. With advanced technology and personalized attention, we provide reliable solutions for all your eye health needs.</p>
            </div>
            <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                {services.map((service, index) => (
                    <motion.div key={index} className='bg-white rounded-3xl p-6 shadow-md hover:shadow-lg transition-all border border-sky-100 hover:border-sky-300' 
                    whileHover={{scale: 1.05}} transition={{type: 'spring', stiffness: 300}} >

                    <div className='flex items-center justify-center mb-4'>
                        {service.icon}
                    </div>
                    <h3 className='text-lg font-semibold text-[#FF6363] mb-2 text-center'> {service.title} </h3>
                    <p className='text-[#034C53] text-sm text-center'> {service.desc} </p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  )
}

export default Services