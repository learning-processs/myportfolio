import React from 'react'
import { motion } from 'framer-motion'
import { FaLinkedin, FaLocationDot } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaDribbble, FaGithub, FaTwitter } from 'react-icons/fa';



const Contact = () => {
  return (
    <motion.div 
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      id='contact'
      className='py-20 bg-[#1a1a1a]'
    >
        <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-4">Get In <span className='text-purple-600'>Touch</span></h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">Have a project in mind or want to collaborate?
                 Let's talk!</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl 
            mx-auto">
                {/* LEFT */}
                <div className="">
                    <form className='space-y-6 '>
                        <div className="">
                            <label htmlFor="name" className='block to-gray-300 mb-2'>Your Name</label>
                            <input type="text" className='w-full bg-stone-600/20 border border-stone-700  rounded-lg px-4 py-3 
                            outline-none' />
                        </div>

                         <div className="">
                            <label htmlFor="email" className='block to-gray-300 mb-2'> Email Address</label>
                            <input type="text" className='w-full bg-stone-600/20 border border-stone-700  rounded-lg px-4 py-3 
                            outline-none' />
                        </div>

                         <div className="">
                            <label htmlFor="message" className='block to-gray-300 mb-2'>Your Message</label>
                            <textarea type="text"  className='w-full h-40 bg-stone-600/20 border border-stone-700  rounded-lg px-4 py-3 
                            outline-none' />
                        </div>

                        <button type='submit' className='bg-purple-600 w-full px-6 py-3 
                        font-medium rounded-lg hover:bg-purple-700 transtion duration-300 cursor-pointer'>Send Message</button>
                    </form>
                </div>
                {/* RIGHT */}
                <div className="space-y-8">
                    <div className="flex items-start">
                        <div className="text-purple-600 text-2xl mr-4">
                            <FaLocationDot className=''/>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Location</h3>
                            <p className="text-gray-400">Deoria, Uttar Pradesh</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="text-purple-600 text-2xl mr-4">
                            <MdEmail />
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Email</h3>
                            <p className="text-gray-400">hello@gmail.com</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="text-purple-600 text-2xl mr-4">
                            <FaPhone  className=''/>
                        </div>
                        <div className="">
                            <h3 className="text-lg font-semibold mb-2">Phone</h3>
                            <p className="text-gray-400">+91 123-4567-890</p>
                        </div>
                    </div>

                    {/* FLLOW ME */}
                    <div className="pt-4">
                        <h3 className="text-lg font-semibold mb-4">Follow Me</h3>
                        <div className="flex space-x-4">
                            <a href="#" className="w-12 h-12 rounded-full bg-stone-800 flex items-center
                            justify-center text-purple-600 hover:bg-purple-600 hover:text-white transiton duration-300">
                                <FaGithub/>
                            </a>

                            <a href="#" className="w-12 h-12 rounded-full bg-stone-800 flex items-center
                            justify-center text-blue-600 hover:bg-blue-600 hover:text-white transiton duration-300">
                                <FaLinkedin/>
                            </a>

                            <a href="#" className="w-12 h-12 rounded-full bg-stone-800 flex items-center
                            justify-center text-sky-600 hover:bg-sky-600 hover:text-white transiton duration-300">
                                <FaTwitter/>
                            </a>

                            <a href="#" className="w-12 h-12 rounded-full bg-stone-800 flex items-center
                            justify-center text-orange-600 hover:bg-orange-600 hover:text-white transiton duration-300">
                                <FaDribbble/>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      
    </motion.div>
  )
}

export default Contact
