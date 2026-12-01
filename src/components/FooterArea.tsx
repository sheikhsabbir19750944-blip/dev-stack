import React from "react";

const FooterArea = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        
        {/* উপরের অংশ: ৪টি কলাম (ব্র্যান্ড লোগো + ৩টি লিংক কলাম) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-gray-100">
          
          {/* কলাম ১: লোগো ও সংক্ষিপ্ত বিবরণ */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg logo-box-gradient flex items-center justify-center text-white font-bold text-xs shadow-sm">
                DS
              </div>
              <span className="text-lg font-extrabold text-slate-900">
                Dev <span className="text-pink-600">Stack</span>
              </span>
            </a>
            <p className="text-xs text-gray-500 leading-relaxed max-w-xs">
              Compare modern web technologies side by side and assemble the ideal development stack for your next project.
            </p>
          </div>

          {/* কলাম ২: Product */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-4">Product</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li><a href="#technologies" className="hover:text-pink-600 transition">Technologies</a></li>
              <li><a href="#projects" className="hover:text-pink-600 transition">Popular Stacks</a></li>
              <li><a href="#compare" className="hover:text-pink-600 transition">Compare Tools</a></li>
              <li><a href="#roadmap" className="hover:text-pink-600 transition">Roadmap</a></li>
            </ul>
          </div>

          {/* কলাম ৩: Resources */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-4">Resources</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li><a href="#docs" className="hover:text-pink-600 transition">Documentation</a></li>
              <li><a href="#guides" className="hover:text-pink-600 transition">Developer Guides</a></li>
              <li><a href="#blog" className="hover:text-pink-600 transition">Tech Blog</a></li>
              <li><a href="#community" className="hover:text-pink-600 transition">Community</a></li>
            </ul>
          </div>

          {/* কলাম ৪: Company */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-4">Company</h4>
            <ul className="space-y-2.5 text-xs text-gray-500">
              <li><a href="#about" className="hover:text-pink-600 transition">About Us</a></li>
              <li><a href="#contact" className="hover:text-pink-600 transition">Contact</a></li>
              <li><a href="#privacy" className="hover:text-pink-600 transition">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-pink-600 transition">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* নিচের অংশ: কপিরাইট ও সোশ্যাল লিংক */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Dev Stack. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-gray-700 transition">
              GitHub
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gray-700 transition">
              Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-gray-700 transition">
              LinkedIn
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default FooterArea;