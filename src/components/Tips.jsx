import { Armchair, Droplets, Leaf, Monitor, SunMedium } from 'lucide-react';
import React, { useState } from 'react';

function Tips() {
  const [activeTip, setActiveTip] = useState(0);

  const tips = [
    {
      title: 'Natural Light Exposure',
      content: 'Spend 10-15 minutes outdoors in natural light daily to help regulate eye health and circadian rhythm.',
      icon: <SunMedium size={28} color="#00A19D" />,
    },
    {
      title: 'Digital Blink Reminders',
      content: 'Set reminders to consciously blink while using screens to prevent dry eyes and eye strain.',
      icon: <Monitor size={28} color="#00A19D" />,
    },
    {
      title: 'Warm Compress',
      content: 'Use a warm compress over closed eyes 2 to 3 times a week to improve tear gland function and reduce dryness.',
      icon: <Droplets size={28} color="#00A19D" />,
    },
    {
      title: 'Eye Healthy Diet',
      content: 'Include lutein-rich greens, omega 3 fatty acids and berries in your diet to strengthen retinal health.',
      icon: <Leaf size={28} color="#00A19D" />,
    },
    {
      title: 'Screen Free Breaks',
      content: 'Take at least one 30 minute screen free break daily to allow your eyes to fully relax and reset.',
      icon: <Armchair size={28} color="#00A19D" />,
    },
  ];

  return (
    <section id="tips" className="max-w-7xl mx-auto px-4 py-16 mt-3 rounded-2xl" style={{backgroundImage: 'linear-gradient(-225deg, #E3FDF5 0%, #FFE6FA 100%)'}}>

      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#00235B] mb-3">EyeGlow Guide</h2>
        <p className="text-lg text-[#1C315E] max-w-2xl mx-auto">
          EyeGlow Guide offers simple, practical tips to keep your eyes healthy, reduce strain, and maintain bright, clear vision every day.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-10">
        {tips.map((tip, index) => (
          <button
            key={index}
            onClick={() => setActiveTip(index)}
            className={`p-5 rounded-xl transition-all duration-300 flex flex-col items-center justify-center text-center
              ${activeTip === index
                ? 'bg-white shadow-xl border-b-4 border-[#B0CAC7] transition'
                : 'bg-gray-100 hover:bg-[#b2e8ef]'}`
            }
          >
            <div className="mb-3">{tip.icon}</div>
            <h3 className="font-medium text-[#161D6F] text-sm md:text-base">{tip.title}</h3>
          </button>
        ))}
      </div>

      <div className="rounded-3xl p-8 shadow-xl bg-linear-to-r from-[#E9DEF9] to-[#FBFCDB]">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="shrink-0 p-4 rounded-full bg-white shadow-md">
            {tips[activeTip].icon}
          </div>
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-[#0F4C75] mb-3">
              {tips[activeTip].title}
            </h3>
            <p className="text-lg md:text-xl text-[#0F4C75] leading-relaxed">
              {tips[activeTip].content}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Tips;
