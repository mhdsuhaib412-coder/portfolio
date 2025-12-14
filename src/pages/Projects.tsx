import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import ParticlesBackground from "@/components/ParticlesBackground";
import GradientBlurs from "@/components/GradientBlurs";
import AnimatedSection from "@/components/AnimatedSection";

const projects = [
  {
    title: "OVBA - OnRoad Vehicle BreakDown Application",
    description: "This Vehicle breakdown Assistance System is Fully Customized web Application where  mechanic can view Each user request and give a solution  to those vehicle problem ",
    image: "https://images.pexels.com/photos/8931961/pexels-photo-8931961.jpeg",
    tags: ["PHP", "Js", "MySql", "HTML", "CSS"],
    github: "https://github.com/mhdsuhaib412-coder/OVBA",
    // demo: "#",
    color: "#a855f7",
  },
  {
    title: "MobileHub - E-commerce Platform for Mobile Phones and Electronics",
    description: "Our website is a simple and reliable online platform where customers can purchase mobile phones and electronic devices easily and securely.",
    image: "https://imgs.search.brave.com/v54lPhOBb2RMzKL7hCFq3X8SFDiRFBHuelCZeJ_stbw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNzEv/NTE4Lzc2Mi9zbWFs/bC9idXNpbmVzc21h/bi1wcmVzZW50aW5n/LWUtY29tbWVyY2Ut/Z2xvYmFsLW5ldHdv/cmstb24taGlzLWhh/bmQtc2hvd2Nhc2lu/Zy1vbmxpbmUtc2hv/cHBpbmctZ2xvYmFs/LW1hcmtldHBsYWNl/LWRpZ2l0YWwtbWFy/a2V0aW5nLWFuZC10/ZWNobm9sb2dpY2Fs/LWlubm92YXRpb24t/cGhvdG8uanBn",
    tags: ["Node.js", "Express.js", "TailwindCSS", "MongoDB"],
    github: "https://github.com/mhdsuhaib412-coder/mini-ecom",
    // demo: "#",
    color: "#3b82f6",
  },
  // {
  //   title: "Real-Time Chat App",
  //   description: "Feature-rich chat application with WebSocket support, file sharing, and video calls.",
  //   image: "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=600&h=400&fit=crop",
  //   tags: ["React", "Socket.io", "WebRTC", "Redis"],
  //   github: "#",
  //   demo: "#",
  //   color: "#ec4899",
  // },

];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ 
      scale: 1.02, 
      rotateY: 5, 
      rotateX: -5,
      boxShadow: `0 25px 50px -12px ${project.color}40`
    }}
    className="project-card group"
    style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
  >
    <div className="relative overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
      
      {/* Hover overlay with buttons */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <motion.a
          href={project.github}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full glass neon-border"
        >
          <Github size={20} />
        </motion.a>
        <motion.a
          // href={project.demo}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-full glass neon-border"
        >
          <ExternalLink size={20} />
        </motion.a>
      </motion.div>
    </div>

    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
        {project.title}
      </h3>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs rounded-full glass"
            style={{ borderColor: `${project.color}50` }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>

    {/* Glow effect on hover */}
    <motion.div
      className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
      style={{
        background: `radial-gradient(circle at center, ${project.color}20 0%, transparent 70%)`,
      }}
    />
  </motion.div>
);

const Projects = () => {
  return (
    <section className="relative min-h-screen py-32 overflow-hidden">
      <ParticlesBackground density={40} />
      <GradientBlurs variant="projects" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h1 className="section-heading">My Projects</h1>
          <p className="section-subheading mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
