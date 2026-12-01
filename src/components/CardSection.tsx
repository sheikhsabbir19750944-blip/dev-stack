

import React, { useEffect, useState } from "react";

interface TechItem {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  rating: number;
  difficulty: string;
  badge: string;
}

const CardSection = () => {

  const [technologies, setTechnologies] = useState<TechItem[]>([]);


  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setTechnologies(data));
  }, []);

  return (
    <section id="technologies" className="max-w-7xl mx-auto px-4 md:px-8 py-14">
      
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold text-slate-900">
          Explore the <span className="brand-gradient-text">Technologies</span>
        </h2>
        <p className="text-sm text-gray-500 mt-1.5">
          Pick one technology per category to build your ideal stack.
        </p>
      </div>


      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
     
        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {technologies.map((tech) => (
            <div
              key={tech.id}
              className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <img src={tech.icon} alt={tech.name} className="w-8 h-8" />
                  <span className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                    {tech.badge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{tech.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-5">
                  {tech.description}
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                  <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                    {tech.category}
                  </span>
                  <span>{tech.difficulty}</span>
                  <span className="font-semibold text-slate-800">⭐ {tech.rating}</span>
                </div>

                <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                  Add to Stack
                </button>
              </div>
            </div>
          ))}
        </div>

       
        <aside className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">Your Stack</h3>
          <p className="text-xs text-gray-500 mt-1 mb-5">
            No technologies selected yet.
          </p>
          <div className="border-2 border-dashed border-gray-200 rounded-xl py-10 px-4 text-center">
            <p className="text-xs text-gray-400">Your stack is empty.</p>
          </div>
        </aside>

      </div>
    </section>
  );
};

export default CardSection;