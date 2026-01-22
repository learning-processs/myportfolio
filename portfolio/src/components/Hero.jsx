import React from 'react'
import { motion } from "motion/react"
import { assets } from '../assets/emma-watson-staitc/assets/assets'
const Hero = () => {
  return (
    <motion.div 
    initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    id='home'
    className='min-h-screen flex items-center  pt-40 pb-16 bg-gradient-to-r from-[#1a1a1a]
    via-[#2d2d2d] to-[#1a1a1]'
    >
        <div className="container mx-auto px-6 flex flex-col md:flex-row
        items-center justify-between">
            {/* // Left  */}
            <div className="md:w-1/2 mb-10 md:mb-0">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 ">Hi, I'm <span className='text-purple-600'>Anu Kushwaha</span></h1>
                <h2 className="text-2xl md:text-4xl font-semibold mb-6 typewriter">Full Stack Developer</h2>
                <p className="text-lg text-gray-300 mb-8">I create a stunning web experiences with modern technologies 
                    and innovative design.
                </p>
                <div className="flex space-x-4">
                    <a href="#projects" className="px-6 py-3 bg-purple-600 rounded-lg font-medium hover:bg-purple-700 transition duration-300">View Work</a>
                    <a href="#contact" className="px-6 py-3 border border-purple-600  rounded-lg font-medium transition duration-300 hover:bg-purple-700/20">Contact Me</a>
                </div>
            </div>

            {/* // Right  */}
            <div className="md:w-1/2 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 ">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-700 to-pink-700 
                    animate-pulse opacity-70">
                        <img 
                         src={assets.profileImg} alt="" className='relative rounded-full w-64 h-64 md:w-80 md:h-80
                         object-cover z-10 animate-float' />
                    </div>
                </div>
            </div>
        </div>
    </motion.div>
  )
}

export default Hero
