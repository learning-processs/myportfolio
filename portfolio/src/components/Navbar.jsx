import React, { useState } from 'react'
import {nav} from 'framer-motion/client'
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";
import { NavLink } from 'react-router-dom';


const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
  return (
    <nav className='fixed w-full z-50 bg-black/90 backdrop-blur-sm
    py-4 px-8 shadow-lg'>
      <div className="container mx-auto flex justify-between items-center">
        <div className="">
            <NavLink to="/" className="text-3xl font-bold text-white">
                Anu <span className='text-purple-600'>Kushwaha</span>
                <div className="w-4 h-4 bg-purple-600 rounded-full"></div>
            </NavLink>
        </div>
        <div className="hidden md:flex space-x-10">
            <NavLink to='/home'  className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Home</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all
                duation-300 group-hover:w-full'></span>
            </NavLink>

            <NavLink to='/about' className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>About</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all
                duation-300 group-hover:w-full'></span>
            </NavLink>

            <NavLink to="/skills" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Skills</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all
                duation-300 group-hover:w-full'></span>
            </NavLink>

            {/* <a href="#experience" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Experience</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all
                duation-300 group-hover:w-full'></span>
            </a> */}

            <NavLink to="contact" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Contact</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-600 transition-all
                duation-300 group-hover:w-full'></span>
            </NavLink>

        </div>

        {/* Mobile */}
        <div className="md:hidden">
            {
                showMenu ?
                <RxCross2 onClick={()=>setShowMenu(!showMenu)} className='text-2xl cursor-pointer font-extrabold'/> :
                <RxHamburgerMenu  onClick={()=>setShowMenu(!showMenu)} className='text-2xl cursor-pointer'/>
            }  
        </div>
      </div>
      
      {/* Mobile Menu */}
      {
        showMenu && <div className=" md:hidden mt-4 bg-black h-screen rounded-lg
        p-4 flex  flex-col space-y-4 ">
            <a onClick={()=>setShowMenu(!showMenu)} href="#home" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Home</span>
                
            </a>
            <hr className="bg-gray-900 w-full" />
            <a onClick={()=>setShowMenu(!showMenu)} href="#about" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>About</span>
                
            </a>
            <hr className="bg-gray-900 w-full" />

            <a onClick={()=>setShowMenu(!showMenu)} href="#skills" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Skills</span>
            </a>
            <hr className="bg-gray-900 w-full" />

            <a onClick={()=>setShowMenu(!showMenu)} href="#contact" className="relative text-white/80 transtion duration-300 
            hover:text-purple-600 group">
                <span>Contact</span>
                
            </a>
            <hr className="bg-gray-900 w-full" />
      </div>
      }
      
    </nav>
  )
}

export default Navbar
