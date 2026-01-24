import React from 'react'
import { image, span } from 'framer-motion/client'

const ProjectCard = ({title, description,image,tech,code,demo}) => {
  return (
    <div className='bg-black/30 rounded-2xl overflow-hidden hover:-translate-y-2
    transiton duration-300 cursor-pointer'>
      <img src={image} alt="title" className="w-full h-60 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
            {
                tech.map((item,index)=>(
                    <span className='px-3 py-1 bg-stone-800 rounded-full text-sm' key={index}>{item}</span>
                ))
            }
        </div>
        <div className="flex gap-2">
            <a href={demo} target='_blank' className="flex-1 text-center px-4 py-2 bg-purple-600 
            rounded-lg font-medium hover:bg-purple-700 transition duration-300">View Demo</a>

            <a href={code} target='_blank' className="flex-1 text-center px-4 py-2 border border-purple-600 
            rounded-lg font-medium hover:bg-purple-600/20 transition duration-300">Code</a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard
