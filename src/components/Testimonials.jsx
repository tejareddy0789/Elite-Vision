import React from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Williams",
      review:
        "The doctors here are incredibly kind and knowledgeable. My vision improved within weeks, and the care was exceptional!",
    },
    {
      name: "Aarav Patel",
      review:
        "I was nervous about my treatment, but the team made me feel completely comfortable. Highly recommended!",
    },
    {
      name: "Emily Johnson",
      review:
        "Fast service, advanced equipment, and friendly staff. I finally feel confident about my eye health.",
    },
  ];

  return (
    <section
      id="testimonials"
      className="max-w-6xl mx-auto px-4 py-16"
    >
     
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#00235B]">
          What Our Patients Say
        </h2>
        <p className="text-lg text-[#1C315E] max-w-xl mx-auto mt-3">
          Trusted by thousands of patients who rely on us for clear vision,
          expert care, and long lasting results.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-blue-300 hover:border-blue-500"
          >

            <p className="text-[#0F4C75] text-base leading-relaxed mb-4">
              “{t.review}”
            </p>

 
            <h3 className="font-semibold text-[#00235B] text-lg">
              — {t.name}
            </h3>
          </div>
        ))}
      </div>

  
      <div className="text-center mt-12">
        <p className="text-xl md:text-2xl font-semibold text-[#00235B]">
          Trusted by <span className="bg-linear-to-r from-[#00A19D] via-[#3B82F6] to-[#9333EA] text-transparent bg-clip-text">10,000+ patients</span> across our community.
        </p>
      </div>
    </section>
  );
}

export default Testimonials;
