import { FaGithub, FaLinkedin, FaReact, FaNodeJs, FaDatabase } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiExpress, SiTypescript, SiDocker } from "react-icons/si";
import { MdEmail, MdPhone } from "react-icons/md";


export const personalDetails = {
  name: "Pranav Goel",
  title: "Creative Full Stack Developer",
  location: "Delhi, India",
  tagline: "Architecting robust solutions with a creative touch.",
  email: "pranavgoel2022@gmail.com",
  phone: "+91 9873563624",
  resume: "../images-pdf/Pranav-Resume (6).pdf", 
  socials: {
    github: "https://github.com/PranavGoel26",
    linkedin: "https://linkedin.com/in/pranav-goel22",
    twitter: "https://twitter.com", 
  }
};


export const skills = [
  { name: "React.js", icon: <FaReact className="text-blue-400" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-500" /> },
  { name: "Express", icon: <SiExpress className="text-gray-500 dark:text-gray-300" /> },
  { name: "MongoDB", icon: <SiMongodb className="text-green-600" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-400" /> },
  { name: "Redux/Context", icon: <FaDatabase className="text-purple-500" /> },
  { name: "DevOps", icon: <SiDocker className="text-blue-600" /> },
];

export const projects = [
  {
    id: 1,
    title: "MarketWise - Trading Platform",
    tagline: "Real-time Stock Trading System",
    description: "A robust trading platform inspired by Zerodha. It features real-time market data via WebSockets, secure JWT authentication, and interactive dashboards for portfolio management.",
    tech: ["MERN Stack", "WebSockets", "MongoDB", "JWT"],
    role: "Full Stack Developer"
  },
  {
    id: 2,
    title: "Study Notion - EdTech Platform",
    tagline: "Educational Content Management",
    description: "A comprehensive EdTech platform allowing users to create, consume, and rate educational content. Features seamless payment processing and cloud-based media management.",
    tech: ["React", "Node.js", "Express", "Tailwind", "MongoDB"],
    role: "Full Stack Developer"
  }
  
];

export const experience = [
  {
    id: 1,
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "Present",
    desc: "Delivering tailored web solutions for diverse clients using the MERN stack. Focusing on performance, scalability, and responsive design."
  }
];