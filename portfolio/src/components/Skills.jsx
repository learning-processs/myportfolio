import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/emma-watson-staitc/assets/assets'

const Skills = () => {
  return (
    <motion.div 
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      id='skills'
      className='py-20 bg-[#1a1a1a]'
    >
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4"> My <span className='text-purple-600'>skills</span></h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
                Technologies I work with to bring ideas to life
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8
            max-w-5xl mx-auto">
                {
                    skills.map((skill,index)=>(
                        <div className="bg-stone-800 hover:-translate-y-2 transition duration-300 
                        cursor-pointer rounded-2xl p-6" key={index}>
                            <div className="flex items-center mb-4">
                                <skill.icon className='w-12 h-12 text-purple-600 mr-6'/>
                                <h3 className="text-xl font-semibold">{skill.title}</h3>
                            </div>
                            <p className="text-gray-400 mb-4">{skill.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {
                                    skill.tags.map((tech)=>(
                                        <span className="px-3 py-1 bg-stone-800 rounded-full text-sm" key={tech}>{tech}</span>
                                    ))
                                }
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
      
    </motion.div>
  )
}

export default Skills
