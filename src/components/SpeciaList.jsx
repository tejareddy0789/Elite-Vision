import React from "react";

const eyeSpecialists = [
  {
    title: "Ophthalmologist",
    description:
      "A medical doctor (MD/DO) who can diagnose and treat all eye diseases, prescribe medication, and perform eye surgery.",
    subs: [
      "Cornea & External Disease",
      "Retina Specialist",
      "Glaucoma Specialist",
      "Pediatric Ophthalmologist",
      "Neuro-Ophthalmologist",
      "Oculoplastic Surgeon",
    ],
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

export default function specialistList() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 text-center mb-10">
          Types of Eye Specialists
        </h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {eyeSpecialists.map((item, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-6 border border-gray-200 hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-blue-700 mb-3">
                {item.title}
              </h2>

              <p className="text-gray-700 mb-3">{item.description}</p>

              {item.subs && (
                <ul className="list-disc ml-5 text-gray-600 text-sm">
                  {item.subs.map((sub, i) => (
                    <li key={i}>{sub}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
