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
  const [selectedStack, setSelectedStack] = useState<TechItem[]>([]);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);


  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setTechnologies(data))
      .catch((err) => console.error("Error loading data:", err));
  }, []);

 
  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

 
  const handleAddToStack = (tech: TechItem) => {
   
    const isAlreadyAdded = selectedStack.some((item) => item.id === tech.id);
    if (isAlreadyAdded) {
      showToast(`${tech.name} is already in your stack!`, "error");
      return;
    }

    
    const hasSameCategory = selectedStack.some((item) => item.category === tech.category);
    if (hasSameCategory) {
      showToast(`You already picked a ${tech.category} technology! Remove it first.`, "error");
      return;
    }

   
    setSelectedStack([...selectedStack, tech]);
    showToast(`${tech.name} added to your stack!`, "success");
  };

 
  const handleRemoveItem = (id: string, name: string) => {
    const updatedStack = selectedStack.filter((item) => item.id !== id);
    setSelectedStack(updatedStack);
    showToast(`${name} removed from your stack.`, "error");
  };

  
  const handleRemoveAll = () => {
    setSelectedStack([]);
    showToast("All technologies removed from your stack.", "error");
  };

  return (
    <section id="technologies" className="max-w-7xl mx-auto px-4 md:px-8 py-14 relative">
      
     
      {toast && (
        <div
          className={`fixed top-24 right-5 z-50 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium transition-all ${
            toast.type === "success" ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          {toast.type === "success" ? "✅ " : "⚠️ "}
          {toast.message}
        </div>
      )}

      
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
          {technologies.map((tech) => {
            const isSelected = selectedStack.some((item) => item.id === tech.id);

            return (
              <div
                key={tech.id}
            
                className={`bg-white rounded-2xl p-6 shadow-sm flex flex-col justify-between transition-all duration-200 ${
                  isSelected
                    ? "border-2 border-pink-500 ring-4 ring-pink-50 shadow-md"
                    : "border border-gray-100 hover:border-gray-300 hover:shadow-md"
                }`}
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

                
                  <button
                    onClick={() => handleAddToStack(tech)}
                    className={`w-full text-xs font-medium py-2.5 rounded-xl transition cursor-pointer ${
                      isSelected
                        ? "bg-emerald-600 text-white"
                        : "bg-[#0f172a] text-white hover:bg-slate-800"
                    }`}
                  >
                    {isSelected ? "Added to Stack ✓" : "Add to Stack"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

       
        <aside className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm sticky top-24">
          <h3 className="text-lg font-bold text-slate-900">Your Stack</h3>
          <p className="text-xs text-gray-500 mt-1 mb-5">
            {selectedStack.length === 0
              ? "No technologies selected yet."
              : `${selectedStack.length} ${selectedStack.length === 1 ? "Technology" : "Technologies"} Selected`}
          </p>

          {selectedStack.length === 0 ? (
            <div className="border-2 border-dashed border-gray-200 rounded-xl py-10 px-4 text-center">
              <p className="text-xs text-gray-400">Your stack is empty.</p>
            </div>
          ) : (
            <div>
             
              <div className="space-y-3 mb-6">
                {selectedStack.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-50 border border-gray-100 rounded-xl p-3"
                  >
                    <div className="flex items-center gap-3">
                      <img src={item.icon} alt={item.name} className="w-6 h-6" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{item.name}</h4>
                        <span className="text-[11px] text-gray-400">{item.category}</span>
                      </div>
                    </div>

                   
                    <button
                      onClick={() => handleRemoveItem(item.id, item.name)}
                      className="text-gray-400 hover:text-rose-600 text-sm font-bold px-1.5 transition cursor-pointer"
                      title="Remove item"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>

            
              <button
                onClick={handleRemoveAll}
                className="w-full border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold py-2.5 rounded-xl transition cursor-pointer"
              >
                Remove All
              </button>
            </div>
          )}
        </aside>

      </div>
    </section>
  );
};

export default CardSection;