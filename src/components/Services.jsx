import React from 'react';
import img from "../assets/Group 14.svg";
import img1 from "../assets/Group 24.png";

function Services() {
    return (
        <div id="service" className="max-w-[1170px] mx-auto px-4 py-16">
            <h2 className="text-1xl text-[#265A6A] font-sm text-6 text-center mb-8 underline">Services</h2>
            <p className="text-center text-[#265A6A] text-[45px] mb-12">Building Digital Product <br /> With Better Experience</p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="group bg-white  shadow-lg p-6 hover:bg-[#08546C] hover:text-white transition duration-300 cursor-pointer">
                    <span className="w-[50px] h-[50px] bg-[#F5FBFC] flex justify-center items-center rounded-full group-hover:bg-[#FFA800] group-hover:text-white"><img className='group-hover:filter group-hover:brightness-0 group-hover:invert' src={img} alt="UI/UX Design" /></span>
                    <h3 className="text-xl font-semibold mb-4">UI/UX Design</h3>
                    <p className="text-gray-600 group-hover:text-white">I’ve created a user interface and user experience with some proccess and method.</p>
                </div>
                <div className="group bg-white  shadow-lg p-6 hover:bg-[#08546C] hover:text-white transition duration-300 cursor-pointer">
                    <span className="w-[50px] h-[50px] bg-[#F5FBFC] flex justify-center items-center rounded-full group-hover:bg-[#FFA800] group-hover:text-white"><img className='group-hover:filter group-hover:brightness-0 group-hover:invert' src={img1} alt="Web Development" /></span>
                    <h3 className="text-xl font-semibold mb-4">Web Development</h3>
                    <p className="text-gray-600 group-hover:text-white">I’ve created a user interface and user experience with some proccess and method.</p>
                </div>
                <div className="group bg-white  shadow-lg p-6 hover:bg-[#08546C] hover:text-white transition duration-300 cursor-pointer">
                    <span className="w-[50px] h-[50px] bg-[#F5FBFC] flex justify-center items-center rounded-full group-hover:bg-[#FFA800] group-hover:text-white"><img className="group-hover:filter group-hover:brightness-0 group-hover:invert" src={img1} alt="Visual Branding" /></span>
                    <h3 className="text-xl font-semibold mb-4">Visual Branding</h3>
                    <p className="text-gray-600 group-hover:text-white">I’ve created a brand identity with a focus on visual consistency and messaging .</p>
                </div>
                <div className="group bg-white shadow-lg p-6 hover:bg-[#08546C] hover:text-white transition duration-300 cursor-pointer">
                    <span className="w-[50px] h-[50px] bg-[#F5FBFC] flex justify-center items-center rounded-full group-hover:bg-[#FFA800] group-hover:text-white"><img className="group-hover:filter group-hover:brightness-0 group-hover:invert" src={img} alt="App Development" /></span>
                    <h3 className="text-xl font-semibold mb-4">App Development</h3>
                    <p className="text-gray-600 group-hover:text-white">I’ve created a brand identity with a focus on visual consistency and messaging .</p>
                </div>
            </div>
        </div>
    );
}

export default Services;
