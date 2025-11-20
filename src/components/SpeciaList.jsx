import React from "react";

const eyeSpecialists = [
  {
    title: "Ophthalmologist",
    description:
      "A medical doctor (MD/DO) who can diagnose and treat all eye diseases, prescribe medication, and perform eye surgery.",
  },
  {
    title: "Optometrist",
    description:
      "A Doctor of Optometry (OD) who provides primary vision care including exams, vision testing, and prescriptions for glasses or contacts.",
  },
  {
    title: "Optician",
    description:
      "Trained professional who fits and dispenses eyeglasses and contact lenses based on prescriptions from optometrists or ophthalmologists.",
  },
  {
    title: "Orthoptist",
    description:
      "Specialist in diagnosing and treating disorders of eye movement, binocular vision, and conditions like strabismus and amblyopia.",
  },
  {
    title: "Ocularist",
    description:
      "Professional who designs and fits custom prosthetic (artificial) eyes for patients who need them.",
  },
  {
    title: "Low Vision Therapist",
    description:
      "Helps people with low vision use devices and strategies to maximize remaining sight for daily tasks.",
  },
  {
    title: "Neuro-Ophthalmologist",
    description:
      "Ophthalmologist specializing in vision problems related to the brain and nervous system.",
  },
  {
    title: "Ophthalmic Medical Practitioner (OMP)",
    description:
      "Medical doctor trained to perform eye exams, diagnose conditions, and prescribe glasses or contact lenses.",
  },
];

function Specialist() {
  return (
    <section
      id="specialist"
      className="py-24" style={{backgroundImage: 'linear-gradient(-225deg, #FFFEFF 0%, #D7FFFE 100%)'}}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#000B58] mb-4">
            Types of Eye Specialists
          </h2>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Explore the various types of eye care professionals and their
            specialized roles in maintaining and improving vision health.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {eyeSpecialists.map((specialist, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-lg transition-all border border-sky-100 hover:border-sky-300"
            >
              <h3 className="text-lg font-semibold text-[#FF6363] mb-2 text-center">
                {specialist.title}
              </h3>

              <p className="text-[#034C53] text-sm text-center mb-4">
                {specialist.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specialist;
