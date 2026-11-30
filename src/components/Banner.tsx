import React from 'react';
import BannerImg from "../assets/banner-stack.png"
const Banner = () => {
    return (
        <div>
            <section id='home' className='bg-white py-14 md:py-20'>
                <div className='max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
                    <div className='max-w-xl'>
                        <h1 className='text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 leading-[1.15 tracking-tight'>Build Your Ideal <br />
                         <span className='brand-gradient-text'>Development Stack</span>
                        </h1>
                        <p className='mt-5 text-base sm:text-lg text-gray-500 leading-relaxed '>Explore frontend, backend, database, and tooling options, compare
                        them side by side, and put together the stack that fits your next
                        project.</p>
                        <div className='mt-8 flex flex-wrap items-center gap-8'>
                         <a className='brand-gradient-bg text-white text-sm font-semibold py-3 px-6 rounded-lg shadow-sm hover:opacity-90' href="#">Explore Technologies</a>
                        <a className='bg-white text-gray-500 border border-gray-200 text-sm font-semibold px-6 py-3 rounded-lg hover:bg-gray-50 transition' href="#">Learn More</a>
                        </div>
                    </div>
                    <div>
                        <img src={BannerImg} alt="Images" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Banner;