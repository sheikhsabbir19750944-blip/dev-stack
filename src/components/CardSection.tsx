
import React from "react";

const CardSection = () => {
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
          
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                  alt="React"
                  className="w-8 h-8"
                />
                <span className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                  Popular
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">React</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A declarative, component-based JavaScript library for building modern user interfaces.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Frontend
                </span>
                <span>Beginner-Friendly</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
                  alt="Vue.js"
                  className="w-8 h-8"
                />
                <span className="bg-emerald-50 text-emerald-600 text-xs font-medium px-3 py-1 rounded-full">
                  Versatile
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Vue.js</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                An approachable, performant, and versatile framework for building web user interfaces.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Frontend
                </span>
                <span>Beginner-Friendly</span>
                <span className="font-semibold text-slate-800">⭐ 4.8</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

        
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg"
                  alt="Svelte"
                  className="w-8 h-8"
                />
                <span className="bg-orange-50 text-orange-600 text-xs font-medium px-3 py-1 rounded-full">
                  Fast
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Svelte</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                Cybernetically enhanced web apps with compile-time reactivity and zero virtual DOM overhead.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Frontend
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.8</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

         
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                  alt="Next.js"
                  className="w-8 h-8"
                />
                <span className="bg-slate-100 text-slate-700 text-xs font-medium px-3 py-1 rounded-full">
                  Fullstack
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Next.js</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                The React framework for production with hybrid static and server rendering capabilities.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Frontend
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

         
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                  alt="Node.js"
                  className="w-8 h-8"
                />
                <span className="bg-green-50 text-green-600 text-xs font-medium px-3 py-1 rounded-full">
                  Standard
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Node.js</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                An asynchronous event-driven JavaScript runtime built on Chrome's V8 JavaScript engine.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Backend
                </span>
                <span>Beginner-Friendly</span>
                <span className="font-semibold text-slate-800">⭐ 4.8</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

        
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
                  alt="PostgreSQL"
                  className="w-8 h-8"
                />
                <span className="bg-sky-50 text-sky-600 text-xs font-medium px-3 py-1 rounded-full">
                  Top SQL
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">PostgreSQL</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A powerful, open-source object-relational database system with proven reliability.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Database
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

       
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg"
                  alt="Redis"
                  className="w-8 h-8"
                />
                <span className="bg-red-50 text-red-600 text-xs font-medium px-3 py-1 rounded-full">
                  Cache
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Redis</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                In-memory data structure store used as a high-speed database, cache, and message broker.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Database
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.8</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

        
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
                  alt="JavaScript"
                  className="w-8 h-8"
                />
                <span className="bg-yellow-50 text-yellow-700 text-xs font-medium px-3 py-1 rounded-full">
                  Ubiquitous
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">JavaScript</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                The versatile, ubiquitous scripting language powering dynamic behavior across the web.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Language
                </span>
                <span>Beginner-Friendly</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

       
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
                  alt="TypeScript"
                  className="w-8 h-8"
                />
                <span className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">
                  Essential
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">TypeScript</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A strongly typed programming language that builds on JavaScript for robust tooling.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Language
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

     
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg"
                  alt="Java"
                  className="w-8 h-8"
                />
                <span className="bg-amber-50 text-amber-700 text-xs font-medium px-3 py-1 rounded-full">
                  Robust
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Java</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A secure, object-oriented programming language designed for portability and scale.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Language
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.6</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

        
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"
                  alt="Tailwind CSS"
                  className="w-8 h-8"
                />
                <span className="bg-cyan-50 text-cyan-600 text-xs font-medium px-3 py-1 rounded-full">
                  Modern
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Tailwind CSS</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A utility-first CSS framework packed with classes that can be composed to build custom UI.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  Styling
                </span>
                <span>Beginner-Friendly</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

         
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
                  alt="Docker"
                  className="w-8 h-8"
                />
                <span className="bg-indigo-50 text-indigo-600 text-xs font-medium px-3 py-1 rounded-full">
                  Containers
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Docker</h3>
              <p className="text-xs text-gray-500 leading-relaxed mb-5">
                A platform designed to build, share, and run containerized applications reliably.
              </p>
            </div>
            <div>
              <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-50 pt-3 mb-4">
                <span className="bg-slate-100 text-slate-700 font-medium px-2.5 py-1 rounded-md">
                  DevOps
                </span>
                <span>Intermediate</span>
                <span className="font-semibold text-slate-800">⭐ 4.9</span>
              </div>
              <button className="w-full bg-[#0f172a] text-white text-xs font-medium py-2.5 rounded-xl hover:bg-slate-800 transition cursor-pointer">
                Add to Stack
              </button>
            </div>
          </div>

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