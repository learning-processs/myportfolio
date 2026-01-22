import { motion } from 'framer-motion'
import React from 'react'
import { aboutInfo, assets } from '../assets/emma-watson-staitc/assets/assets'
motion
const About = () => {
  return (
    <motion.div 
    // initial={{opacity : 0, y:50}}
    // whileInView = {{opacity:1, y:0}}
    // transition={{duration:0.8, ease:'easeInOut'}}
    // viewport={{one:true}}
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    id='about'
    className='py-20 bg-black/20'>
      <h2 className="text-3xl font-bold text-center mb-4">About <span className='text-purple-600'>Me</span></h2>
      <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
        Get to know more about my background and passion
      </p>

      {/* IMG + MY JOURNEY */}
      <div className="flex flex-col md:flex-row items-center gap-12 mx-auto px-6">
        {/* left */}
        <div className="md:w-1/2 rounded-2xl overflow-hidden ">
            <motion.img 
                initial={{opacity:0, y:50}}
                whileInView={{opacity:1, y:0}}
                transition={{duration:0.9, ease:'easeOut'}}
                viewport={{once:false, amount:0.2}}            
            src={assets.profileImg} alt="" className="w-full h-full object-cover" />
        </div>
        {/* right */}
        <motion.div 
            initial={{opacity:0, y:50}}
            whileInView={{opacity:1, y:0}}
            transition={{duration:0.9, ease:'easeOut'}}
            viewport={{once:false, amount:0.2}} 
            className="md:w-1/2">
            <div className="rounded-2xl p-8">
                <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
                <p className="text-gray-300 mb-6">I'm passionate full-stack developer with 5y experiences
                    creating digital solutions for bussiness around the world. Mu journey
                    started with basic HTML/CSS website and has evolved into building complex web
                    applications with modern framworks.
                    <br />
                    <br />
                    When I'm not coding, you can find me exploring new technologies, contributing to
                    open-source projects, or sharing my knowledge through tech and tutorials. I believe 
                    in continuous learning and pushing the boundaries of what's possible on web.
                </p>
                {/* CARDS */}
                <div className=" grid grid-cols-1 md:grid-cols-2 gap-6 ">
                    {
                        aboutInfo.map((data,index)=>(
                            <div className="bg-black/30  rounded-2xl p-6 transition-transform
                            duration-300 hover:-translate-y-2 cursor-pointer" key={index}>
                                <div className="text-purple-600 text-4xl mb-4">
                                    <data.icon/>
                                </div>
                                <h3 className=" text-xl font-semibold">{data.title}</h3>
                                <p className="hidden lg:block text-gray-400">{data.description}</p>
                            </div>
                        ))
                    }
                </div>

            </div>
           
        </motion.div>
      </div>
    </motion.div>
  )
}

export default About
