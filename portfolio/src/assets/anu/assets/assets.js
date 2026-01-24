import { FaLightbulb, FaPaintBrush, FaCode, FaReact, FaServer, FaMobileAlt, FaTools, FaNodeJs, FaStripe, FaVuejs, FaFire, FaDatabase, FaCloud, FaRobot } from 'react-icons/fa';

import profileImg from '../assets/profile.png';
import projectImg1 from '../assets/project1.png';
import projectImg4 from '../assets/project4.png';
import projectImg5 from '../assets/project5.png';
import projectImg6 from '../assets/project6.png';


export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React.js', 'JavaScript', 'TailwindCSS']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs.',
    tags: ['Node.js', 'Express', '', '']
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB', '']
  },
  
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub', 'Figma', ]
  }
];



export const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack MERN e-commerce application with user authentication, product listing, cart management, and order processing using RESTful APIs.",
    image: projectImg1,
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    icons: [FaReact, FaNodeJs, FaDatabase , FaStripe],
    demo: "https://ecommerce-app-frontend-ivory.vercel.app",
    code: "https://github.com/learning-processs/ecommerce-app.git",
  },
 
  {
    title: "Portfolio Website",
    description: "A responsive React.js portfolio website showcasing projects, skills, and smooth Ul animations.",
    image: projectImg4,
    tech: ["React.js", "Tailwind CSS", "Framer Motion"],
    icons: [FaReact, FaCloud],
    demo: "https://myportfolio-seven-theta.vercel.app",
    code: "https://github.com/learning-processs/myportfolio.git",
  },
  {
    title: "Chat App",
    description: "A real-time chat application built with React, Node.js, and MongoDB, supporting  message, emojis, and file sharing..",
    image: projectImg5,
    tech: [ "React", "Node.js", "MongoDB"],
    icons: [FaReact, FaNodeJs, FaDatabase ],
    demo: "https://letstalk-two.vercel.app",
    code: "https://github.com/learning-processs/letstalk.git",
  },
  {
    title: "AI Image Generator",
    description: "An Al-powered image generation web app that converts text prompts into images using API integration and authentication.",
    image: projectImg6,
    tech: ["React", "Cloudinary", "Tailwind CSS","Node.js","Express.js", "MongoDB"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "https://imagify-frontend-eta.vercel.app",
    code: "https://github.com/learning-processs/imagify.git",
  }
];



