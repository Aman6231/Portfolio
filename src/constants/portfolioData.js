import { FaGithub, FaLinkedin, FaTwitter, FaShieldAlt, FaNetworkWired, FaBug, FaLock } from 'react-icons/fa';

export const portfolioData = {
  hero: {
    name: "Aman Gurung",
    role: "Backend Developer & Cyber Security",
    description: "I am passionate about building scalable applications, optimizing performance, and tackling complex challenges while delivering high-quality solutions.",
    resumeLink: "/resume.pdf", // Dummy link, file will be in public or assets
  },
  about: {
    bio: "As a passionate Backend Developer with a strong foundation in server-side technologies, I am eager to contribute my skills to your innovative team. My experience in building scalable applications and optimizing performance aligns perfectly with your goals. I thrive in collaborative environments and am excited about the opportunity to tackle complex challenges while delivering high-quality solutions. Joining your team would be a significant step in my career, and I am ready to make a positive impact.",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", // Changed to a more tech/security themed image
  },
  skills: [
    { name: "Network Security", icon: FaNetworkWired, color: "text-blue-500" },
    { name: "Threat Intelligence", icon: FaShieldAlt, color: "text-red-500" },
    { name: "Risk Management", icon: FaLock, color: "text-amber-500" },
    { name: "Vulnerability Assessment", icon: FaBug, color: "text-emerald-500" },
  ],
  projects: [
    {
      id: 1,
      title: "Security Operations Dashboard",
      description: "A centralized dashboard for monitoring network traffic, analyzing threats, and managing vulnerabilities in real-time.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tech: ["Node.js", "React", "Cyber Security", "API"],
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      id: 2,
      title: "Vulnerability Scanner",
      description: "An automated tool designed to scan web applications for common vulnerabilities and provide actionable reports.",
      image: "https://images.unsplash.com/photo-1563206767-5b18f218e8de?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tech: ["Python", "Networking", "Security Protocols"],
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      id: 3,
      title: "Secure API Service",
      description: "A highly secure and scalable RESTful API service implementing advanced authentication and authorization protocols.",
      image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      tech: ["Backend", "Cryptography", "Database"],
      github: "https://github.com",
      live: "https://example.com",
    }
  ],
  experience: [
    {
      id: 1,
      role: "Backend Developer (Cyber Security)",
      company: "AshReborn",
      duration: "Jan 2024 - Jan 2026",
      description: "Enhanced security protocols, reducing vulnerabilities by 60%. Collaborated with frontend teams, ensuring seamless user experiences. Mentored junior developers, fostering a culture of continuous learning. Based in Nepal.",
    },
    {
      id: 2,
      role: "BSc. IT Student",
      company: "Informatics College of Pokhara",
      duration: "2024 - 2027",
      description: "Graduated with First Class Honours in BSc. IT. Participated in national coding competitions.",
    }
  ],
  socials: [
    { name: "GitHub", url: "https://github.com", icon: FaGithub },
    { name: "LinkedIn", url: "https://linkedin.com", icon: FaLinkedin },
    { name: "Twitter", url: "https://twitter.com", icon: FaTwitter },
  ],
  contact: {
    email: "aman.grg.0329@gmail.com",
    address: "Pokhara, Nepal",
  }
};
